import { Suspense } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactFormWithParams } from "@/components/contact/contact-form-with-params";
import { PageHero } from "@/components/page-hero";
import { Eyebrow, Section } from "@/components/ui/section";
import { PENDING_LABEL, siteConfig, whatsappHref } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contato",
  description: "Entre em contato para conversar sobre a sua operação.",
  path: "/contato",
});

function Channel({ label, value, href }: { label: string; value: string | null; href: string | null }) {
  return (
    <div className="grid gap-1 border-b border-line py-4">
      <span className="font-semibold">{label}</span>
      {value && href ? (
        <a href={href} className="text-brand-violet hover:underline" target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
          {value}
        </a>
      ) : (
        <span className="text-body">{value ?? PENDING_LABEL}</span>
      )}
    </div>
  );
}

export default function ContactPage() {
  const { contact } = siteConfig;
  const whatsapp = whatsappHref();
  const fallback = whatsapp
    ? { href: whatsapp, label: "WhatsApp" }
    : contact.email
      ? { href: `mailto:${contact.email}`, label: contact.email }
      : null;

  return (
    <main>
      <PageHero
        eyebrow="Contato"
        title="Conte qual desafio sua operação enfrenta."
        description="Informe o contexto da sua necessidade para iniciar uma conversa comercial."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <aside>
            <Eyebrow>Canais de atendimento</Eyebrow>
            <h2 className="type-display mt-3 mb-4 text-4xl">Como podemos ajudar</h2>
            <p className="leading-relaxed text-body">
              Escolha o tipo de necessidade e compartilhe as informações disponíveis. Retornaremos pelo canal informado.
            </p>
            <div className="mt-6">
              <Channel label="WhatsApp" value={whatsapp ? "Iniciar conversa" : null} href={whatsapp} />
              <Channel label="E-mail" value={contact.email} href={contact.email ? `mailto:${contact.email}` : null} />
              <Channel label="Telefone" value={contact.phone} href={contact.phone ? `tel:${contact.phone.replace(/[^\d+]/g, "")}` : null} />
            </div>
          </aside>
          <Suspense fallback={<ContactForm fallbackHref={fallback?.href ?? null} fallbackLabel={fallback?.label ?? null} />}>
            <ContactFormWithParams fallbackHref={fallback?.href ?? null} fallbackLabel={fallback?.label ?? null} />
          </Suspense>
        </div>
      </Section>
    </main>
  );
}
