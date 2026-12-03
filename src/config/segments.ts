import { ChefHat, ShoppingBag, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { SolutionSlug } from "./solutions";

export type SegmentSlug = "food-service" | "fast-food" | "varejo";

/** Desafio operacional comum e as soluções que respondem a ele (usado nas páginas e no "Encontre soluções"). */
export type SegmentChallenge = { text: string; solutions: SolutionSlug[] };

export type Segment = {
  slug: SegmentSlug;
  title: string;
  summary: string;
  /** Frase de abertura da página do segmento. */
  headline: string;
  /** Tipos de operação atendidos (sem afirmar clientes ou casos). */
  audience: string[];
  challenges: SegmentChallenge[];
  solutions: SolutionSlug[];
  benefits: string[];
  integrations: string[];
  icon: LucideIcon;
};

export const segments: readonly Segment[] = [
  {
    slug: "food-service",
    title: "Food Service",
    summary: "Conecte atendimento, produção e gestão para uma rotina mais organizada.",
    headline: "Do salão à cozinha, a operação falando a mesma língua.",
    audience: ["Restaurantes", "Lanchonetes", "Cafeterias", "Operações de alimentação"],
    challenges: [
      { text: "Atendimento com demanda variável ao longo do dia", solutions: ["gestao-pdv", "infraestrutura"] },
      { text: "Pedidos que precisam chegar com clareza à produção", solutions: ["integracao", "equipamentos"] },
      { text: "Informações de venda e estoque desconectadas da gestão", solutions: ["gestao-pdv", "integracao"] },
    ],
    solutions: ["gestao-pdv", "integracao", "equipamentos", "implantacao"],
    benefits: [
      "Processos mais claros entre salão, balcão e cozinha",
      "Gestão mais consistente das vendas",
      "Melhor acompanhamento da operação",
    ],
    integrations: ["PDV e sistema de gestão", "Impressão e exibição de pedidos na produção", "Meios de pagamento"],
    icon: UtensilsCrossed,
  },
  {
    slug: "fast-food",
    title: "Fast Food",
    summary: "Agilidade operacional e integração entre atendimento, produção e gestão.",
    headline: "Velocidade no pico sem perder o controle da operação.",
    audience: ["Redes e unidades de fast food", "Operações de alto volume"],
    challenges: [
      { text: "Volume alto de atendimento em horários de pico", solutions: ["automacao-comercial", "infraestrutura"] },
      { text: "Sincronização entre pedido, produção e pagamento", solutions: ["integracao", "gestao-pdv"] },
      { text: "Padronização de processos entre turnos e equipes", solutions: ["treinamento", "implantacao"] },
    ],
    solutions: ["automacao-comercial", "gestao-pdv", "integracao", "infraestrutura"],
    benefits: [
      "Fluxos conectados do pedido à entrega",
      "Maior controle sobre cada etapa da operação",
      "Eficiência no atendimento",
    ],
    integrations: ["Canais de pedido", "Produção e expedição", "Gestão e indicadores de venda"],
    icon: ChefHat,
  },
  {
    slug: "varejo",
    title: "Varejo",
    summary: "Venda, gestão e equipamentos trabalhando como um único ecossistema.",
    headline: "Venda, estoque e gestão no mesmo compasso.",
    audience: ["Lojas", "Comércio em geral", "Operações com múltiplos pontos de venda"],
    challenges: [
      { text: "Controle de vendas e estoque em diferentes canais", solutions: ["gestao-pdv", "integracao"] },
      { text: "Equipamentos e sistemas que não conversam entre si", solutions: ["integracao", "equipamentos"] },
      { text: "Informações dispersas para a tomada de decisão", solutions: ["gestao-pdv", "automacao-comercial"] },
    ],
    solutions: ["automacao-comercial", "gestao-pdv", "equipamentos", "suporte"],
    benefits: [
      "Operação mais organizada",
      "Informações disponíveis para decisão",
      "Base tecnológica preparada para crescer",
    ],
    integrations: ["PDV e retaguarda", "Periféricos de venda", "Rede e infraestrutura da loja"],
    icon: ShoppingBag,
  },
];

export function getSegment(slug: string): Segment | undefined {
  return segments.find((segment) => segment.slug === slug);
}

export function segmentHref(slug: SegmentSlug): string {
  return `/segmentos/${slug}`;
}
