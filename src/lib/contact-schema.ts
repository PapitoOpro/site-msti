import { z } from "zod";
import { segments } from "@/config/segments";
import { solutions } from "@/config/solutions";

const OTHER = "Outro";

function withOther(values: string[]): [string, ...string[]] {
  return [...values, OTHER] as unknown as [string, ...string[]];
}

export const segmentOptions = withOther(segments.map((segment) => segment.title));
export const needOptions = withOther(solutions.map((solution) => solution.shortTitle));

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(120, "Nome muito longo."),
  company: z.string().trim().min(2, "Informe o nome da empresa.").max(160, "Nome muito longo."),
  email: z.email("Informe um e-mail válido.").max(160, "E-mail muito longo."),
  phone: z
    .string()
    .trim()
    .refine((value) => {
      const digits = value.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 13;
    }, "Informe um telefone com DDD."),
  segment: z.enum(segmentOptions, { error: "Selecione um segmento." }),
  need: z.enum(needOptions, { error: "Selecione uma necessidade." }),
  message: z
    .string()
    .trim()
    .min(20, "Descreva a necessidade em pelo menos 20 caracteres.")
    .max(4000, "Mensagem muito longa."),
  /** Honeypot anti-spam: deve permanecer vazio. */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactField = Exclude<keyof ContactInput, "website">;

export type ContactResult =
  | { status: "success" }
  | { status: "invalid"; fieldErrors: Partial<Record<ContactField, string>> }
  | { status: "unavailable" }
  | { status: "rate-limited" }
  | { status: "error" };
