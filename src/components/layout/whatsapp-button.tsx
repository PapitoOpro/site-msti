import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/config/site";

/** Botão flutuante; só aparece quando o WhatsApp estiver configurado. */
export function WhatsAppButton() {
  const href = whatsappHref();
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
      className="fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-brand-violet text-white shadow-[0_14px_35px_rgb(38_0_89/0.3)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-indigo"
    >
      <MessageCircle aria-hidden="true" />
    </a>
  );
}
