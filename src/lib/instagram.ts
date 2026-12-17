import "server-only";
import { cacheLife } from "next/cache";
import { instagramSelection, type InstagramPost } from "@/config/instagram";
import { log } from "@/lib/logger";
import { InstagramApiError, listMedia, missingCodes, pickSelected, readToken } from "@/lib/instagram-media";

/**
 * Publicações escolhidas em src/config/instagram.ts, com a imagem atual vinda da API.
 * Guardado por 1 hora (os links de imagem do Instagram expiram, então não podem ficar fixos).
 * Em falha, devolve lista vazia e tenta de novo em 1 minuto: o carrossel segue só com as soluções.
 */
export async function getSelectedInstagramPosts(): Promise<InstagramPost[]> {
  "use cache";

  if (instagramSelection.length === 0) {
    cacheLife("hours");
    return [];
  }

  const token = await readToken();
  if (!token) {
    cacheLife("minutes");
    log("warn", "instagram.token_missing");
    return [];
  }

  try {
    const media = await listMedia(token, { stopWhen: (items) => missingCodes(items, instagramSelection).length === 0 });
    const posts = pickSelected(media, instagramSelection);
    const missing = missingCodes(media, instagramSelection);
    if (missing.length > 0) log("warn", "instagram.posts_not_found", { codes: missing.join(",") });
    cacheLife("hours");
    return posts;
  } catch (error) {
    cacheLife("minutes");
    const status = error instanceof InstagramApiError ? error.status : null;
    log("error", "instagram.fetch_failed", { status, message: error instanceof Error ? error.message : "desconhecido" });
    return [];
  }
}
