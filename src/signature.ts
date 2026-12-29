/**
 * Normalise a status message into a root-cause signature by stripping the
 * instance-specific parts: quoted values, dates/times, document numbers,
 * bare numbers and alphanumeric ids (material/customer/partner numbers).
 * "Material 'MAT-991' does not exist in plant 1000" and
 * "Material 'MAT-123' does not exist in plant 2000" share one signature.
 */
export function normalizeSignature(text: string): string {
  let s = ` ${(text ?? "").toLowerCase()} `;
  s = s.replace(/'[^']*'/g, " <val> ").replace(/"[^"]*"/g, " <val> ").replace(/«[^»]*»/g, " <val> ");
  s = s.replace(/\b\d{4}-\d{2}-\d{2}([t ]\d{2}:\d{2}(:\d{2})?)?\b/g, " <date> ");
  s = s.replace(/\b\d{1,2}[.\/]\d{1,2}[.\/]\d{2,4}\b/g, " <date> ");
  s = s.replace(/\b\d{2}:\d{2}(:\d{2})?\b/g, " <time> ");
  s = s.replace(/\b\d{8,}\b/g, " <doc> "); // document / IDoc numbers
  s = s.replace(/\b[a-z]{0,4}[-_\/]?\d[\w\-\/]*\b/g, (tok) => (/\d/.test(tok) && /[a-z]/.test(tok) ? " <id> " : tok));
  s = s.replace(/\b\d+([.,]\d+)?\b/g, " <n> ");
  s = s.replace(/[^a-z<>\s]/g, " ").replace(/\s+/g, " ").trim();
  return s || "(no status text)";
}

/** Signature for one IDoc: normalised text, else message class/number, else placeholder. */
export function signatureFor(text: string, messageClass = "", messageNumber = "", stacod = ""): string {
  if (text.trim()) return normalizeSignature(text);
  if (messageClass || messageNumber) return `message ${messageClass.toLowerCase()} ${messageNumber}`.trim();
  if (stacod.trim()) return `stacod ${stacod.trim().toLowerCase()}`;
  return "(no status text)";
}
