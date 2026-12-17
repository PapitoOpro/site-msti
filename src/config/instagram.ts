/**
 * Publicações do Instagram escolhidas para o carrossel da home.
 *
 * As imagens vêm da API oficial do Instagram (src/lib/instagram.ts); aqui fica só a escolha.
 * Para incluir um post: cole o link dele e descreva a imagem para leitores de tela.
 * `npm run instagram -- list` mostra os links das publicações recentes.
 * Lista vazia, ou API sem token, = o carrossel mostra só as soluções.
 *
 * Antes de incluir, confira que a publicação não mostra marcas de fornecedores nem nomes de sistemas.
 */
export type InstagramSelection = {
  /** Link da publicação, ex.: "https://www.instagram.com/p/XXXX/". */
  url: string;
  /** Descrição da imagem para leitores de tela. */
  alt: string;
};

export const instagramSelection: readonly InstagramSelection[] = [];

/** Publicação pronta para o carrossel (imagem resolvida pela API). */
export type InstagramPost = { image: string; alt: string; href: string };
