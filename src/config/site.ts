/**
 * Informações institucionais centralizadas.
 *
 * Valores `null` indicam informação PENDENTE (ainda não fornecida pela empresa/marketing).
 * Componentes devem tratar `null` sem inventar dados. Para trocar nome, logo ou contatos,
 * altere apenas este arquivo (e as imagens em /public/brand).
 */

export type NavItem = { label: string; href: string };

export type SiteConfig = {
  /** Nome comercial. `isProvisional` mantém o nome fora do Schema.org enquanto não for definitivo. */
  name: string;
  isProvisional: boolean;
  slogan: string;
  description: string;
  /** Caminho em /public (ex.: "/brand/logo.svg"). `null` usa a marca provisória em texto. */
  logo: { src: string | null; alt: string; width: number; height: number };
  /** Cor usada em metadados do navegador; paleta completa em src/app/globals.css (@theme). */
  themeColor: string;
  locale: string;
  contact: {
    phone: string | null;
    /** Somente dígitos com DDI, ex.: "5511999999999". */
    whatsapp: string | null;
    whatsappMessage: string;
    email: string | null;
    address: string | null;
  };
  social: { label: string; href: string | null }[];
  navigation: NavItem[];
  primaryCta: NavItem;
  technicalArea: NavItem;
};

export const siteConfig: SiteConfig = {
  name: "Nome provisório",
  isProvisional: true,
  slogan: "Tecnologia que conecta negócios.",
  description:
    "Soluções integradas de automação comercial e tecnologia para operações mais eficientes, organizadas e preparadas para crescer.",
  logo: { src: null, alt: "Logotipo", width: 160, height: 40 },
  themeColor: "#4A00A8",
  locale: "pt_BR",
  contact: {
    phone: null,
    whatsapp: null,
    whatsappMessage: "Olá! Gostaria de conversar sobre soluções para a minha operação.",
    email: null,
    address: null,
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/mstidobrasil/" },
    { label: "LinkedIn", href: null },
    { label: "Facebook", href: null },
  ],
  navigation: [
    { label: "Início", href: "/" },
    { label: "Soluções", href: "/solucoes" },
    { label: "Segmentos", href: "/segmentos" },
    { label: "Empresa", href: "/empresa" },
    { label: "Contato", href: "/contato" },
  ],
  primaryCta: { label: "Solicitar contato", href: "/contato" },
  /** Login da equipe (painel e ferramentas); link discreto no rodapé. */
  technicalArea: { label: "Área técnica", href: "https://tecnico.mstiautomacao.com.br" },
};

export const PENDING_LABEL = "A configurar";

/** URL pública do site; defina NEXT_PUBLIC_SITE_URL no ambiente. */
export function getSiteUrl(): URL {
  return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
}

export function whatsappHref(): string | null {
  const { whatsapp, whatsappMessage } = siteConfig.contact;
  if (!whatsapp) return null;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
}
