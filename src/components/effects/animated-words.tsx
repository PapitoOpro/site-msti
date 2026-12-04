import { cn } from "@/lib/cn";

type AnimatedWordsProps = { text: string; highlight?: string; delay?: number; step?: number };

/**
 * Título que entra palavra por palavra (CSS puro: anima sem esperar o JavaScript).
 * Leitores de tela recebem a frase inteira; com movimento reduzido, nada anima.
 */
export function AnimatedWords({ text, highlight, delay = 0.1, step = 0.09 }: AnimatedWordsProps) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span
              className={cn(
                "inline-block motion-safe:animate-[word-in_0.9s_cubic-bezier(0.22,1,0.36,1)_both]",
                highlight && word.startsWith(highlight) && "text-[#d9adff]",
              )}
              style={{ animationDelay: `${delay + index * step}s` }}
            >
              {word}
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </>
  );
}
