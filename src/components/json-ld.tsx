import { getSiteUrl, siteConfig } from "@/config/site";

/** Schema.org Organization com dados reais apenas: não renderiza enquanto o nome for provisório. */
export function OrganizationJsonLd() {
  if (siteConfig.isProvisional) return null;

  const url = getSiteUrl();
  const { contact, logo, social } = siteConfig;
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: url.toString(),
    description: siteConfig.description,
    ...(logo.src ? { logo: new URL(logo.src, url).toString() } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.address ? { address: contact.address } : {}),
    sameAs: social.flatMap((item) => (item.href ? [item.href] : [])),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
