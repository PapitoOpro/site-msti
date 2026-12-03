import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { z } from "zod";

const smtpEnvSchema = z.object({
  SMTP_HOST: z.string().trim().min(1),
  SMTP_PORT: z.coerce.number().int().positive(),
  SMTP_USER: z.string().trim().min(1),
  SMTP_PASS: z.string().min(1),
  SMTP_FROM: z.string().trim().min(1),
  CONTACT_TO: z.string().trim().min(1),
});

type SmtpEnv = z.infer<typeof smtpEnvSchema>;

export type MailMessage = { subject: string; text: string; replyTo: string };

export type Mailer = { send(message: MailMessage): Promise<void> };

let cached: { env: SmtpEnv; transport: Transporter } | null = null;

/** Retorna `null` quando o SMTP não está configurado (envio indisponível, nunca simulado). */
export function getMailer(): Mailer | null {
  if (!cached) {
    const parsed = smtpEnvSchema.safeParse(process.env);
    if (!parsed.success) return null;
    const env = parsed.data;
    const transport = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      socketTimeout: 20_000,
    });
    cached = { env, transport };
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
