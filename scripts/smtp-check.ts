/**
 * Verifica a conexão e a autenticação SMTP do formulário de contato, sem enviar nada.
 * Com --send, envia um e-mail de teste para CONTACT_TO.
 * Uso: npm run check:smtp [-- --send]  (lê .env.local). Nunca imprime a senha.
 */
import { createSmtpTransport, smtpEnvSchema } from "../src/lib/smtp.ts";

function log(level: "info" | "error", msg: string, extra: Record<string, unknown> = {}): void {
  const line = JSON.stringify({ level, msg, ...extra });
  if (level === "error") console.error(line);
  else console.log(line);
}

async function main(): Promise<number> {
  const parsed = smtpEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const missing = [...new Set(parsed.error.issues.map((issue) => String(issue.path[0])))];
    log("error", "smtp_env_incompleto", { missing });
    return 1;
  }

  const env = parsed.data;
  const transport = createSmtpTransport(env);
  const target = { host: env.SMTP_HOST, port: env.SMTP_PORT };

  try {
    await transport.verify();
    log("info", "smtp_autenticado", target);

    if (process.argv.includes("--send")) {
      const info = await transport.sendMail({
        from: env.SMTP_FROM,
        to: env.CONTACT_TO,
        subject: "[Teste] Formulário de contato do site",
        text: "E-mail de teste da homologação do site. Se chegou, o envio do formulário está configurado.",
      });
      log("info", "smtp_teste_enviado", { messageId: info.messageId, accepted: info.accepted?.length ?? 0, rejected: info.rejected?.length ?? 0 });
    }
    return 0;
  } catch (error) {
    const { code, message } = error as { code?: string; message?: string };
    log("error", "smtp_falhou", { ...target, code: code ?? null, message: message ?? String(error) });
    return 1;
  } finally {
    transport.close();
  }
}

process.exitCode = await main();
