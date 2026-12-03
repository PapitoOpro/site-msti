"use client";

import { useSearchParams } from "next/navigation";
import { prefillFromParams } from "@/lib/contact-prefill";
import { ContactForm } from "./contact-form";

type Props = { fallbackHref: string | null; fallbackLabel: string | null };

/** Lê ?segmento=&desafio= para pré-preencher o formulário. Deve ficar dentro de <Suspense>. */
export function ContactFormWithParams(props: Props) {
  const searchParams = useSearchParams();
  const prefill = prefillFromParams(searchParams);
  return <ContactForm key={searchParams.toString()} {...props} prefill={prefill} />;
}
