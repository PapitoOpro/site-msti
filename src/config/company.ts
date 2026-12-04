/**
 * Forma de atuação. São compromissos de trabalho, não números ou resultados.
 * Revisar com a empresa antes da publicação.
 */
/** Ilustração animada de cada diferencial na home. */
export type DifferentialArt = "hub" | "process" | "onsite" | "monitor";

export const differentials: readonly { title: string; description: string; art: DifferentialArt }[] = [
  {
    title: "Um responsável pela integração",
    art: "hub",
    description: "Sistemas, equipamentos e rede tratados em conjunto, com um único ponto de contato para a operação.",
  },
  {
    title: "Processo antes do equipamento",
    art: "process",
    description: "Primeiro entendemos como a operação funciona; depois indicamos a tecnologia que faz sentido para ela.",
  },
  {
    title: "Implantação no ambiente real",
    art: "onsite",
    description: "Configuração, testes e treinamento feitos onde a equipe trabalha, com a rotina do negócio em mente.",
  },
  {
    title: "Acompanhamento depois da entrada em operação",
    art: "monitor",
    description: "Suporte próximo para ajustar a solução conforme o negócio cresce e muda.",
  },
];

/** Metodologia: sequência real de etapas. */
export const methodology: readonly { title: string; description: string }[] = [
  { title: "Diagnóstico", description: "Conversa e visita para entender o fluxo da operação e os pontos de atrito." },
  { title: "Projeto", description: "Definição de sistemas, equipamentos e infraestrutura que se integram ao processo." },
  { title: "Implantação", description: "Instalação e configuração com o mínimo de interrupção na rotina." },
  { title: "Treinamento", description: "Equipe preparada para usar os recursos no dia a dia." },
  { title: "Acompanhamento", description: "Suporte e ajustes conforme a operação evolui." },
];

/**
 * Textos institucionais. `null` = pendente (não inventar).
 * `draft: true` = redação sugerida, precisa de aprovação da empresa antes de publicar.
 */
export const institutional: {
  history: string | null;
  purpose: { text: string; draft: boolean };
  vision: { text: string; draft: boolean };
} = {
  history: null,
  purpose: {
    text: "Conectar tecnologia, processos e pessoas para que operações comerciais funcionem com mais clareza, eficiência e segurança.",
    draft: true,
  },
  vision: {
    text: "Ser reconhecida como a integradora de referência para operações de food service e varejo que querem crescer com tecnologia bem implantada.",
    draft: true,
  },
};
