import "server-only";
import type { Transporter } from "nodemailer";
import { createSmtpTransport, smtpEnvSchema, type SmtpEnv } from "./smtp";

export type MailMessage = { subject: string; text: string; replyTo: string };

export type Mailer = { send(message: MailMessage): Promise<void> };

let cached: { env: SmtpEnv; transport: Transporter } | null = null;

/** Retorna `null` quando o SMTP não está configurado (envio indisponível, nunca simulado). */
export function getMailer(): Mailer | null {
  if (!cached) {
    const parsed = smtpEnvSchema.safeParse(process.env);
    if (!parsed.success) return null;
    cached = { env: parsed.data, transport: createSmtpTransport(parsed.data) };
  }
  const { env, transport } = cached;
  return {
    async send(message) {
      await transport.sendMail({
        from: env.SMTP_FROM,
        to: env.CONTACT_TO,
        replyTo: message.replyTo,
        subject: message.subject,
        text: message.text,
      });
    },
  };
}
