import type { SolutionSlug } from "./solutions";

/** Pontos do mapa da operação (hero). Coordenadas no viewBox 600×420 do diagrama. */
export type EcosystemNodeId = "atendimento" | "producao" | "pagamento" | "gestao" | "integracao" | "infraestrutura" | "servicos";

export type EcosystemNode = {
  id: EcosystemNodeId;
  label: string;
  title: string;
  description: string;
  solutions: SolutionSlug[];
};

export const ecosystemNodes: readonly EcosystemNode[] = [
  {
    id: "integracao",
    label: "Integração",
    title: "Tudo conversando entre si",
    description: "Sistemas e equipamentos compartilham as mesmas informações, sem redigitação entre atendimento, produção, pagamento e gestão.",
    solutions: ["integracao", "automacao-comercial"],
  },
  {
    id: "atendimento",
    label: "Atendimento",
    title: "O pedido começa certo",
    description: "PDV e canais de venda configurados para registrar o pedido com agilidade e enviar cada informação para onde ela precisa ir.",
    solutions: ["gestao-pdv", "equipamentos"],
  },
  {
    id: "producao",
    label: "Produção",
    title: "A cozinha e o estoque recebem o que precisam",
    description: "Pedidos chegam organizados à produção e as baixas de estoque acompanham o que foi vendido.",
    solutions: ["integracao", "equipamentos"],
  },
  {
    id: "pagamento",
    label: "Pagamento",
    title: "Recebimento sem etapas soltas",
    description: "Meios de pagamento ligados à venda, para fechar o atendimento sem conferências manuais paralelas.",
    solutions: ["automacao-comercial", "equipamentos"],
  },
  {
    id: "gestao",
    label: "Gestão",
    title: "Informação para decidir",
    description: "Vendas, estoque e operação reunidos em uma visão de gestão que acompanha o dia a dia do negócio.",
    solutions: ["gestao-pdv", "automacao-comercial"],
  },
  {
    id: "infraestrutura",
    label: "Infraestrutura e rede",
    title: "A base que mantém tudo funcionando",
    description: "Rede, conectividade e recursos dimensionados para a operação não parar nos horários de maior movimento.",
    solutions: ["infraestrutura"],
  },
  {
    id: "servicos",
    label: "Implantação, treinamento e suporte",
    title: "Gente acompanhando cada etapa",
    description: "Implantação no ambiente real, equipe treinada e suporte para ajustar a solução conforme a operação muda.",
    solutions: ["implantacao", "treinamento", "suporte"],
  },
];

/** Camadas do ecossistema (seção de soluções da home). */
export const ecosystemLayers: readonly { title: string; description: string; solutions: SolutionSlug[] }[] = [
  { title: "Processos", description: "Como a operação funciona no dia a dia.", solutions: ["implantacao", "treinamento"] },
  { title: "Sistemas", description: "Onde as informações são registradas e cruzadas.", solutions: ["gestao-pdv", "automacao-comercial", "integracao"] },
  { title: "Equipamentos", description: "O que a equipe usa no balcão, no salão e na produção.", solutions: ["equipamentos"] },
  { title: "Infraestrutura", description: "O que sustenta tudo, inclusive no pico de movimento.", solutions: ["infraestrutura"] },
];
