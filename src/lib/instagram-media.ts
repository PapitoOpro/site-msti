/**
 * Acesso à API oficial do Instagram (login do Instagram, host graph.instagram.com).
 * Sem dependências do Next: usado pelo site (src/lib/instagram.ts) e pelos scripts (scripts/instagram.ts).
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { z } from "zod";
import type { InstagramPost, InstagramSelection } from "../config/instagram.ts";

const API = "https://graph.instagram.com";
const TIMEOUT_MS = 8000;
const PAGE_SIZE = 50;
export const MAX_PAGES = 4;

/** Hosts aceitos para imagens; precisam bater com images.remotePatterns em next.config.ts. */
export const IMAGE_HOST_SUFFIXES = [".cdninstagram.com", ".fbcdn.net"] as const;

const mediaSchema = z.object({
  id: z.string(),
  media_type: z.enum(["IMAGE", "VIDEO", "CAROUSEL_ALBUM"]),
  media_url: z.string().optional(),
  thumbnail_url: z.string().optional(),
  permalink: z.string(),
  caption: z.string().optional(),
  timestamp: z.string().optional(),
});
export type InstagramMedia = z.infer<typeof mediaSchema>;

const mediaPageSchema = z.object({
  data: z.array(mediaSchema),
  paging: z.object({ next: z.string().optional() }).optional(),
});

const tokenResponseSchema = z.object({ access_token: z.string().min(1), expires_in: z.number().positive() });

const tokenFileSchema = z.object({
  accessToken: z.string().min(1),
  expiresAt: z.string(),
  refreshedAt: z.string(),
});
export type StoredToken = z.infer<typeof tokenFileSchema>;

export class InstagramApiError extends Error {
  readonly status: number | null;

  constructor(message: string, status: number | null) {
    super(message);
    this.name = "InstagramApiError";
    this.status = status;
  }
}

/** Código do post no link (instagram.com/p/CODIGO, /reel/CODIGO ou /tv/CODIGO). */
export function shortcodeFromUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (!/(^|\.)instagram\.com$/.test(parsed.hostname)) return null;
    const match = parsed.pathname.match(/^\/(?:[\w.]+\/)?(?:p|reel|reels|tv)\/([\w-]+)/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

export function isAllowedImageUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && IMAGE_HOST_SUFFIXES.some((suffix) => parsed.hostname.endsWith(suffix));
  } catch {
    return false;
  }
}

/** Imagem que representa o post: vídeo usa a capa; álbum, a primeira foto. */
export function imageOf(media: InstagramMedia): string | null {
  const url = media.media_type === "VIDEO" ? media.thumbnail_url : media.media_url;
  return url && isAllowedImageUrl(url) ? url : null;
}

/** Posts escolhidos, na ordem da seleção. Os que não forem achados ou não tiverem imagem válida ficam de fora. */
export function pickSelected(media: readonly InstagramMedia[], selection: readonly InstagramSelection[]): InstagramPost[] {
  const byCode = new Map<string, InstagramMedia>();
  for (const item of media) {
    const code = shortcodeFromUrl(item.permalink);
    if (code) byCode.set(code, item);
  }

  const posts: InstagramPost[] = [];
  for (const choice of selection) {
    const code = shortcodeFromUrl(choice.url);
    const item = code ? byCode.get(code) : undefined;
    const image = item ? imageOf(item) : null;
    if (item && image) posts.push({ image, alt: choice.alt, href: item.permalink });
  }
  return posts;
}

/** Códigos da seleção que ainda não apareceram na lista. */
export function missingCodes(media: readonly InstagramMedia[], selection: readonly InstagramSelection[]): string[] {
  const found = new Set(media.map((item) => shortcodeFromUrl(item.permalink)));
  return selection.map((choice) => shortcodeFromUrl(choice.url)).filter((code): code is string => code !== null && !found.has(code));
}

async function getJson(url: string): Promise<unknown> {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), cache: "no-store" });
  if (!response.ok) throw new InstagramApiError(`HTTP ${response.status}`, response.status);
  return response.json();
}

/**
 * Lista as publicações mais recentes da conta, página a página.
 * Com `stopWhen`, para assim que a condição for satisfeita (ex.: todos os posts escolhidos encontrados).
 */
export async function listMedia(
  accessToken: string,
  { maxPages = MAX_PAGES, stopWhen }: { maxPages?: number; stopWhen?: (media: InstagramMedia[]) => boolean } = {},
): Promise<InstagramMedia[]> {
  const fields = "id,media_type,media_url,thumbnail_url,permalink,caption,timestamp";
  const params = new URLSearchParams({ fields, limit: String(PAGE_SIZE), access_token: accessToken });
  let next: string | undefined = `${API}/me/media?${params}`;
  const media: InstagramMedia[] = [];

  for (let page = 0; next && page < maxPages; page += 1) {
    const parsed = mediaPageSchema.safeParse(await getJson(next));
    if (!parsed.success) throw new InstagramApiError("resposta inesperada da API", null);
    media.push(...parsed.data.data);
    if (stopWhen?.(media)) break;
    next = parsed.data.paging?.next;
  }
  return media;
}

/** Renova o token de longa duração (precisa ter mais de 24 h e não ter vencido). Vale 60 dias a partir da renovação. */
export async function refreshToken(accessToken: string, now: Date = new Date()): Promise<StoredToken> {
  const params = new URLSearchParams({ grant_type: "ig_refresh_token", access_token: accessToken });
  const parsed = tokenResponseSchema.safeParse(await getJson(`${API}/refresh_access_token?${params}`));
  if (!parsed.success) throw new InstagramApiError("resposta inesperada na renovação do token", null);
  return {
    accessToken: parsed.data.access_token,
    expiresAt: new Date(now.getTime() + parsed.data.expires_in * 1000).toISOString(),
    refreshedAt: now.toISOString(),
  };
}

export function tokenFilePath(env: NodeJS.ProcessEnv = process.env): string {
  return env.INSTAGRAM_TOKEN_FILE || ".data/instagram-token.json";
}

/** Token salvo pela renovação; sem arquivo, usa INSTAGRAM_ACCESS_TOKEN (o primeiro token, gerado no painel da Meta). */
export async function readToken(env: NodeJS.ProcessEnv = process.env): Promise<string | null> {
  try {
    const parsed = tokenFileSchema.safeParse(JSON.parse(await readFile(/*turbopackIgnore: true*/ tokenFilePath(env), "utf8")));
    if (parsed.success) return parsed.data.accessToken;
  } catch {
    // Sem arquivo ainda: segue para a variável de ambiente.
  }
  return env.INSTAGRAM_ACCESS_TOKEN || null;
}

export async function saveToken(token: StoredToken, env: NodeJS.ProcessEnv = process.env): Promise<string> {
  const path = tokenFilePath(env);
  await mkdir(/*turbopackIgnore: true*/ dirname(path), { recursive: true });
  await writeFile(/*turbopackIgnore: true*/ path, `${JSON.stringify(token, null, 2)}\n`, { encoding: "utf8", mode: 0o600 });
  return path;
}
