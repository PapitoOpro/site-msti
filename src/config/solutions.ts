import {
  Cable,
  Cpu,
  GraduationCap,
  Headphones,
  MonitorCog,
  Network,
  Rocket,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";

export type SolutionSlug =
  | "automacao-comercial"
  | "gestao-pdv"
  | "integracao"
  | "equipamentos"
  | "infraestrutura"
  | "implantacao"
  | "treinamento"
  | "suporte";

export type Solution = {
  slug: SolutionSlug;
  title: string;
  /** Rótulo curto usado em formulários e no ecossistema. */
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  /** Exibir em destaque na página inicial. */
  featured: boolean;
};

export const solutions: readonly Solution[] = [
  {
    slug: "automacao-comercial",
    title: "Automação comercial",
    shortTitle: "Automação comercial",
    description: "Organize vendas e atendimento com processos preparados para a rotina da operação.",
    icon: ShoppingCart,
    featured: true,
  },
  {
    slug: "gestao-pdv",
    title: "Sistemas de gestão e PDV",
    shortTitle: "Gestão e PDV",
    description: "Conecte registro de vendas, gestão e informações comerciais em uma visão integrada.",
    icon: MonitorCog,
    featured: true,
  },
  {
    slug: "integracao",
    title: "Integração de sistemas",
    shortTitle: "Integração",
    description: "Reduza retrabalho conectando sistemas e fluxos que precisam compartilhar dados.",
    icon: Cable,
    featured: true,
  },
  {
    slug: "equipamentos",
    title: "Equipamentos e periféricos",
    shortTitle: "Equipamentos",
    description: "Seleção e configuração de equipamentos coerentes com a operação do negócio.",
    icon: Cpu,
    featured: false,
  },
  {
    slug: "infraestrutura",
    title: "Infraestrutura tecnológica",
    shortTitle: "Infraestrutura",
    description: "Estruture conectividade, rede e recursos para uma operação mais estável.",
    icon: Network,
    featured: true,
  },
  {
    slug: "implantacao",
    title: "Implantação e configuração",
    shortTitle: "Implantação",
    description: "Planejamento e implantação considerando processos, equipe e ambiente real.",
    icon: Rocket,
    featured: false,
  },
  {
    slug: "treinamento",
    title: "Treinamento",
    shortTitle: "Treinamento",
    description: "Preparação prática para que a equipe utilize os recursos disponíveis com segurança.",
    icon: GraduationCap,
    featured: false,
  },
  {
    slug: "suporte",
    title: "Suporte técnico e acompanhamento",
    shortTitle: "Suporte",
    description: "Apoio técnico para manter a operação organizada e resolver necessidades da rotina.",
    icon: Headphones,
    featured: false,
  },
];

export const featuredSolutions = solutions.filter((solution) => solution.featured);

export function getSolution(slug: SolutionSlug): Solution {
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) throw new Error(`Solução não encontrada: ${slug}`);
  return solution;
}
