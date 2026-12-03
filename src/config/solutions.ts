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
  /** O que a solução envolve (escopo de trabalho, sem marcas ou números). */
  includes: string[];
  /** Soluções com as quais esta se conecta diretamente. */
  related: SolutionSlug[];
};

export const solutions: readonly Solution[] = [
  {
    slug: "automacao-comercial",
    title: "Automação comercial",
    shortTitle: "Automação comercial",
    description: "Organize vendas e atendimento com processos preparados para a rotina da operação.",
    icon: ShoppingCart,
    featured: true,
    includes: ["Mapeamento do fluxo de venda e atendimento", "Configuração de cadastros, regras e rotinas", "Automação de tarefas repetitivas do caixa e da retaguarda"],
    related: ["gestao-pdv", "integracao"],
  },
  {
    slug: "gestao-pdv",
    title: "Sistemas de gestão e PDV",
    shortTitle: "Gestão e PDV",
    description: "Conecte registro de vendas, gestão e informações comerciais em uma visão integrada.",
    icon: MonitorCog,
    featured: true,
    includes: ["Sistema de gestão e frente de caixa", "Cadastro de produtos, preços e formas de pagamento", "Relatórios de venda para acompanhar a operação"],
    related: ["automacao-comercial", "equipamentos"],
  },
  {
    slug: "integracao",
    title: "Integração de sistemas",
    shortTitle: "Integração",
    description: "Reduza retrabalho conectando sistemas e fluxos que precisam compartilhar dados.",
    icon: Cable,
    featured: true,
    includes: ["Levantamento de sistemas e fluxos que precisam trocar dados", "Integração entre PDV, produção, pagamento e gestão", "Redução de redigitação e conferências manuais"],
    related: ["gestao-pdv", "infraestrutura"],
  },
  {
    slug: "equipamentos",
    title: "Equipamentos e periféricos",
    shortTitle: "Equipamentos",
    description: "Seleção e configuração de equipamentos coerentes com a operação do negócio.",
    icon: Cpu,
    featured: false,
    includes: ["Indicação de equipamentos adequados ao processo", "Instalação e configuração de periféricos", "Integração dos equipamentos ao sistema"],
    related: ["gestao-pdv", "implantacao"],
  },
  {
    slug: "infraestrutura",
    title: "Infraestrutura tecnológica",
    shortTitle: "Infraestrutura",
    description: "Estruture conectividade, rede e recursos para uma operação mais estável.",
    icon: Network,
    featured: true,
    includes: ["Rede e conectividade do ponto de venda", "Organização dos pontos de rede e alimentação", "Base preparada para os horários de maior movimento"],
    related: ["integracao", "suporte"],
  },
  {
    slug: "implantacao",
    title: "Implantação e configuração",
    shortTitle: "Implantação",
    description: "Planejamento e implantação considerando processos, equipe e ambiente real.",
    icon: Rocket,
    featured: false,
    includes: ["Planejamento da implantação com a rotina da operação", "Instalação, configuração e testes no ambiente real", "Entrada em operação acompanhada"],
    related: ["treinamento", "equipamentos"],
  },
  {
    slug: "treinamento",
    title: "Treinamento",
    shortTitle: "Treinamento",
    description: "Preparação prática para que a equipe utilize os recursos disponíveis com segurança.",
    icon: GraduationCap,
    featured: false,
    includes: ["Treinamento prático por função", "Material de apoio para a rotina", "Reforço quando entram novas pessoas ou recursos"],
    related: ["implantacao", "suporte"],
  },
  {
    slug: "suporte",
    title: "Suporte técnico e acompanhamento",
    shortTitle: "Suporte",
    description: "Apoio técnico para manter a operação organizada e resolver necessidades da rotina.",
    icon: Headphones,
    featured: false,
    includes: ["Canal de suporte para dúvidas e ocorrências", "Ajustes conforme a operação muda", "Acompanhamento depois da implantação"],
    related: ["treinamento", "infraestrutura"],
  },
];

export const featuredSolutions = solutions.filter((solution) => solution.featured);

export function getSolution(slug: SolutionSlug): Solution {
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) throw new Error(`Solução não encontrada: ${slug}`);
  return solution;
}
