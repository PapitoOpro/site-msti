import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center border-b border-line bg-ice/60 py-20">
      <Container>
        <p className="text-sm font-semibold text-brand-violet">Erro 404</p>
        <h1 className="type-display mt-4 max-w-[720px] text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.98]">Página não encontrada.</h1>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-body">
          O endereço pode ter mudado ou não existe. Volte para o início ou veja as soluções.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">
            Ir para o início <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/solucoes" variant="secondary">
            Ver soluções
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
