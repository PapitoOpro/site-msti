/**
 * Lista o que ainda impede a publicação: conteúdo pendente em src/config e variáveis de ambiente.
 * Uso: npm run check:release  (lê .env.local se existir; em produção, as variáveis do servidor).
 * Sai com código 1 enquanto houver pendência.
 */
import { siteConfig } from "../src/config/site.ts";
import { institutional } from "../src/config/company.ts";
import { smtpEnvSchema } from "../src/lib/smtp.ts";
import { instagramSelection } from "../src/config/instagram.ts";
import { readToken } from "../src/lib/instagram-media.ts";

type Check = { item: string; ok: boolean; hint: string };

const SITE = "src/config/site.ts";
const COMPANY = "src/config/company.ts";

function contentChecks(): Check[] {
  const { contact, logo } = siteConfig;
  return [
    { item: "Nome definitivo", ok: !siteConfig.isProvisional, hint: `${SITE}: name e isProvisional: false` },
    { item: "Logo", ok: logo.src !== null, hint: `arquivo em public/brand e ${SITE}: logo.src, width, height` },
    { item: "Telefone", ok: contact.phone !== null, hint: `${SITE}: contact.phone` },
    { item: "WhatsApp", ok: contact.whatsapp !== null, hint: `${SITE}: contact.whatsapp (só dígitos, com 55)` },
    { item: "E-mail público", ok: contact.email !== null, hint: `${SITE}: contact.email` },
    { item: "Endereço", ok: contact.address !== null, hint: `${SITE}: contact.address` },
    ...siteConfig.social.map((social) => ({
      item: `Rede social: ${social.label}`,
      ok: social.href !== null,
      hint: `${SITE}: social (preencher o link ou remover a entrada)`,
    })),
    { item: "História da empresa", ok: institutional.history !== null, hint: `${COMPANY}: institutional.history` },
    { item: "Propósito aprovado", ok: !institutional.purpose.draft, hint: `${COMPANY}: purpose.draft: false` },
    { item: "Visão aprovada", ok: !institutional.vision.draft, hint: `${COMPANY}: vision.draft: false` },
  ];
}

function siteUrlCheck(): Check {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  let ok = false;
  try {
    const url = raw ? new URL(raw) : null;
    ok = url !== null && url.protocol === "https:" && url.hostname !== "localhost";
  } catch {
    ok = false;
  }
  return { item: "URL pública (https)", ok, hint: "NEXT_PUBLIC_SITE_URL com o domínio final, antes do build" };
}

function smtpCheck(): Check {
  const parsed = smtpEnvSchema.safeParse(process.env);
  const missing = parsed.success ? [] : [...new Set(parsed.error.issues.map((issue) => String(issue.path[0])))];
  return {
    item: "SMTP do formulário",
    ok: parsed.success,
    hint: `definir ${missing.join(", ")}; depois validar com npm run check:smtp`,
  };
}

/** Só exige token quando há publicações escolhidas para o carrossel. */
async function instagramCheck(): Promise<Check> {
  const ok = instagramSelection.length === 0 || (await readToken()) !== null;
  return {
    item: "Token do Instagram",
    ok,
    hint: "INSTAGRAM_ACCESS_TOKEN (ou o arquivo de INSTAGRAM_TOKEN_FILE); depois validar com npm run instagram -- check",
  };
}

function print(title: string, checks: Check[]): number {
  console.log(`\n${title}`);
  for (const check of checks) {
    console.log(check.ok ? `  [ok]       ${check.item}` : `  [pendente] ${check.item}: ${check.hint}`);
  }
  return checks.filter((check) => !check.ok).length;
}

const pending = print("Conteúdo", contentChecks()) + print("Ambiente", [siteUrlCheck(), smtpCheck(), await instagramCheck()]);

if (pending > 0) {
  console.log(`\n${pending} pendência(s). Não publicar até resolver.`);
  process.exitCode = 1;
} else {
  console.log("\nSem pendências de conteúdo ou ambiente.");
}
