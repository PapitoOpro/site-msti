import "server-only";

type Level = "info" | "warn" | "error";

/** Log estruturado em JSON (uma linha por evento). Nunca registre dados pessoais ou segredos. */
export function log(level: Level, event: string, fields: Record<string, string | number | boolean | null> = {}): void {
  const line = JSON.stringify({ ts: new Date().toISOString(), level, event, ...fields });
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.info(line);
}
