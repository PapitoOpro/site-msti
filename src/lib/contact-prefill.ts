import { getSegment, type SegmentSlug } from "@/config/segments";
import { getSolution } from "@/config/solutions";
import type { ContactInput } from "./contact-schema";

export type ContactPrefill = Partial<Pick<ContactInput, "segment" | "need" | "message">>;

/** Link para o contato já com segmento e desafio (somente índices conhecidos; nada de texto livre na URL). */
export function contactHref(segment?: SegmentSlug, challengeIndex?: number): string {
  if (!segment) return "/contato";
  const params = new URLSearchParams({ segmento: segment });
  if (challengeIndex !== undefined) params.set("desafio", String(challengeIndex));
  return `/contato?${params.toString()}`;
}

/** Converte os parâmetros da URL em valores iniciais do formulário; ignora qualquer valor desconhecido. */
export function prefillFromParams(params: { get(name: string): string | null }): ContactPrefill {
  const segment = getSegment(params.get("segmento") ?? "");
  if (!segment) return {};
  const prefill: ContactPrefill = { segment: segment.title };
  const index = Number(params.get("desafio"));
  const challenge = Number.isInteger(index) ? segment.challenges[index] : undefined;
  if (challenge) {
    prefill.need = getSolution(challenge.solutions[0]).shortTitle;
    prefill.message = `Desafio: ${challenge.text}.\n\n`;
  }
  return prefill;
}
