/**
 * Ferramentas da integração com o Instagram (lê .env.local). Nunca imprime o token.
 *
 *   npm run instagram -- list      publicações recentes (link, data, legenda) para escolher em src/config/instagram.ts
 *   npm run instagram -- check     confere se os posts escolhidos foram achados e têm imagem
 *   npm run instagram -- refresh   renova o token (60 dias) e grava em INSTAGRAM_TOKEN_FILE; rodar por agendamento semanal
 */
import { instagramSelection } from "../src/config/instagram.ts";
import {
  InstagramApiError,
  imageOf,
  listMedia,
  missingCodes,
  pickSelected,
  readToken,
  refreshToken,
  saveToken,
} from "../src/lib/instagram-media.ts";

function log(level: "info" | "warn" | "error", msg: string, extra: Record<string, unknown> = {}): void {
  const line = JSON.stringify({ level, msg, ...extra });
  if (level === "error") console.error(line);
  else console.log(line);
}

async function list(token: string): Promise<number> {
  const media = await listMedia(token, { maxPages: 1 });
  for (const item of media) {
    const caption = (item.caption ?? "").replace(/\s+/g, " ").slice(0, 90);
    const date = item.timestamp?.slice(0, 10) ?? "";
    console.log(`${date}  ${item.permalink}  ${imageOf(item) ? "" : "[sem imagem] "}${caption}`);
  }
  log("info", "instagram_listado", { total: media.length });
  return 0;
}

async function check(token: string): Promise<number> {
  if (instagramSelection.length === 0) {
    log("warn", "instagram_sem_selecao", { arquivo: "src/config/instagram.ts" });
    return 1;
  }
  const media = await listMedia(token, { stopWhen: (items) => missingCodes(items, instagramSelection).length === 0 });
  const posts = pickSelected(media, instagramSelection);
  const missing = missingCodes(media, instagramSelection);
  log(missing.length === 0 && posts.length === instagramSelection.length ? "info" : "error", "instagram_selecao", {
    escolhidos: instagramSelection.length,
    prontos: posts.length,
    nao_encontrados: missing,
  });
  return posts.length === instagramSelection.length ? 0 : 1;
}

async function refresh(token: string): Promise<number> {
  const stored = await refreshToken(token);
  const path = await saveToken(stored);
  log("info", "instagram_token_renovado", { arquivo: path, vence_em: stored.expiresAt });
  return 0;
}

async function main(): Promise<number> {
  const command = process.argv[2];
  const commands: Record<string, (token: string) => Promise<number>> = { list, check, refresh };
  const run = command ? commands[command] : undefined;
  if (!run) {
    log("error", "comando_invalido", { use: "list | check | refresh" });
    return 1;
  }

  const token = await readToken();
  if (!token) {
    log("error", "instagram_sem_token", { definir: "INSTAGRAM_ACCESS_TOKEN no .env.local" });
    return 1;
  }

  try {
    return await run(token);
  } catch (error) {
    const status = error instanceof InstagramApiError ? error.status : null;
    log("error", "instagram_falhou", { comando: command, status, message: error instanceof Error ? error.message : String(error) });
    return 1;
  }
}

process.exitCode = await main();
