/**
 * Parceiros e tecnologias. Inclua SOMENTE parceiros reais e autorizados.
 * Lista vazia = seção exibe estado "em definição".
 */
export type Partner = {
  name: string;
  /** Caminho em /public (ex.: "/partners/nome.svg"). */
  logo: string;
  href: string | null;
};

export const partners: readonly Partner[] = [];
