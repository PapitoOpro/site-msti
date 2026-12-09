import Link from "next/link";
import { cacheLife } from "next/cache";
import { PENDING_LABEL, siteConfig, whatsappHref } from "@/config/site";
import { solutions } from "@/config/solutions";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function FooterHeading({ children }: { children: string }) {
  return <p className="mb-4 text-sm font-semibold text-white">{children}</p>;
}

export function Footer() {
  const { contact, social, navigation, name, slogan } = siteConfig;
  const whatsapp = whatsappHref();
  const activeSocial = social.filter((item): item is { label: string; href: string } => item.href !== null);

  return (
    <footer className="bg-ink text-[#dcd8e8]">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">{slogan}</p>
        </div>

        <nav aria-label="Rodapé">
          <FooterHeading>Navegação</FooterHeading>
          <ul className="grid gap-3 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <FooterHeading>Soluções</FooterHeading>
          <ul className="grid gap-3 text-sm">
            {solutions.slice(0, 5).map((solution) => (
              <li key={solution.slug}>
                <Link href={`/solucoes#${solution.slug}`} className="transition-colors hover:text-white">
                  {solution.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <address className="not-italic">
          <FooterHeading>Contato</FooterHeading>
          <ul className="grid gap-3 text-sm text-mist">
            <li>{contact.email ? <a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a> : `E-mail: ${PENDING_LABEL}`}</li>
            <li>{contact.phone ?? `Telefone: ${PENDING_LABEL}`}</li>
            <li>{whatsapp ? <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a> : `WhatsApp: ${PENDING_LABEL}`}</li>
            <li>{contact.address ?? `Endereço: ${PENDING_LABEL}`}</li>
          </ul>
          {activeSocial.length > 0 ? (
            <ul className="mt-5 flex gap-4 text-sm">
              {activeSocial.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </address>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-[13px] text-mist sm:flex-row sm:justify-between">
          <span>
            © <CurrentYear /> {name}
          </span>
          <span className="flex gap-4">
            <span>Todos os direitos reservados</span>
            <a href={siteConfig.technicalArea.href} rel="nofollow" className="transition-colors hover:text-white">
              {siteConfig.technicalArea.label}
            </a>
          </span>
        </Container>
      </div>
    </footer>
  );
}
