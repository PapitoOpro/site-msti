import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";
import { SiteNav } from "./site-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md">
      <Container className="relative flex h-17 items-center justify-between lg:h-19">
        <Logo />
        <SiteNav items={siteConfig.navigation} cta={siteConfig.primaryCta} />
      </Container>
    </header>
  );
}
