import { ChefHat, ShoppingBag, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { SolutionSlug } from "./solutions";

export type SegmentSlug = "food-service" | "fast-food" | "varejo";

export type Segment = {
  slug: SegmentSlug;
  title: string;
  summary: string;
  /** Tipos de operação atendidos (sem afirmar clientes ou casos). */
  audience: string[];
  challenges: string[];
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
    audience: ["Restaurantes", "Lanchonetes", "Cafeterias", "Operações de alimentação"],
    challenges: [
      "Atendimento com demanda variável ao longo do dia",
      "Pedidos que precisam chegar com clareza à produção",
      "Informações de venda e estoque desconectadas da gestão",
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
    audience: ["Redes e unidades de fast food", "Operações de alto volume"],
    challenges: [
      "Volume alto de atendimento em horários de pico",
      "Sincronização entre pedido, produção e pagamento",
      "Padronização de processos entre turnos e equipes",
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
    audience: ["Lojas", "Comércio em geral", "Operações com múltiplos pontos de venda"],
    challenges: [
      "Controle de vendas e estoque em diferentes canais",
      "Equipamentos e sistemas que não conversam entre si",
      "Informações dispersas para a tomada de decisão",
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
