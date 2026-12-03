import nodemailer, { type Transporter } from "nodemailer";
import { z } from "zod";

/** Variáveis de SMTP; compartilhado entre o envio do site e o script de verificação. */
export const smtpEnvSchema = z.object({
  SMTP_HOST: z.string().trim().min(1),
  SMTP_PORT: z.coerce.number().int().positive(),
  SMTP_USER: z.string().trim().min(1),
  SMTP_PASS: z.string().min(1),
  SMTP_FROM: z.string().trim().min(1),
  CONTACT_TO: z.string().trim().min(1),
});

export type SmtpEnv = z.infer<typeof smtpEnvSchema>;

export function createSmtpTransport(env: SmtpEnv): Transporter {
  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 15_000,
    greetingTimeout: 15_000,
    socketTimeout: 20_000,
  });
}
