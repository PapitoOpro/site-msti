"use server";

import { headers } from "next/headers";
import { contactSchema, type ContactField, type ContactInput, type ContactResult } from "@/lib/contact-schema";
import { log } from "@/lib/logger";
import { getMailer } from "@/lib/mailer";
import { isRateLimited } from "@/lib/rate-limit";

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function formatMessage(data: ContactInput): string {
  return [
    "Novo contato recebido pelo site.",
    "",
    `Nome: ${data.name}`,
    `Empresa: ${data.company}`,
    `E-mail: ${data.email}`,
    `Telefone/WhatsApp: ${data.phone}`,
    `Segmento: ${data.segment}`,
    `Necessidade: ${data.need}`,
    "",
    "Mensagem:",
    data.message,
  ].join("\n");
}

async function clientKey(): Promise<string> {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || requestHeaders.get("x-real-ip") || "unknown";
}

export async function submitContact(input: unknown): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && field !== "website" && !(field in fieldErrors)) {
        fieldErrors[field as ContactField] = issue.message;
      }
    }
    if (Object.keys(fieldErrors).length === 0) {
      // Honeypot preenchido: responde como erro genérico sem revelar o motivo.
      log("warn", "contact.honeypot");
      return { status: "error" };
    }
    return { status: "invalid", fieldErrors };
  }

  if (isRateLimited(await clientKey())) {
    log("warn", "contact.rate_limited");
    return { status: "rate-limited" };
  }

  const mailer = getMailer();
  if (!mailer) {
    log("warn", "contact.smtp_not_configured");
    return { status: "unavailable" };
  }

  const data = parsed.data;
  try {
    await mailer.send({
      subject: singleLine(`[Site] Contato: ${data.company} (${data.segment})`),
      text: formatMessage(data),
      replyTo: data.email,
    });
    log("info", "contact.sent", { segment: data.segment, need: data.need });
    return { status: "success" };
  } catch (error) {
    const code = (error as { code?: string }).code ?? "unknown";
    log("error", "contact.send_failed", { code });
    return { status: "error" };
  }
}
