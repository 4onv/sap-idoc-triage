import { createHash } from "node:crypto";
import type { Analysis, Dataset } from "./types.js";

/** Stable hashed pseudonym: same input -> same pseudonym across runs and reports. */
export function pseudonym(prefix: string, value: string): string {
  return `${prefix}-${createHash("sha256").update(value).digest("hex").slice(0, 8)}`;
}

/**
 * Replace partner numbers and user names with stable hashed pseudonyms
 * (PARTNER-<sha256[:8]>, USER-<sha256[:8]>) everywhere in the analysis,
 * including example status texts. DOCNUMs and message types are kept:
 * they are the evidence keys a reviewer needs to re-check in WE02.
 */
export function anonymiseAnalysis(a: Analysis, ds: Dataset): Analysis {
  const map = new Map<string, string>();
  for (const d of ds.idocs) {
    for (const p of [d.sndprn, d.rcvprn, d.partner]) if (p && !map.has(p)) map.set(p, pseudonym("PARTNER", p));
  }
  for (const s of ds.statuses) if (s.uname && !map.has(s.uname)) map.set(s.uname, pseudonym("USER", s.uname));
  for (const p of ds.partners) if (p.partner && !map.has(p.partner)) map.set(p.partner, pseudonym("PARTNER", p.partner));
  const entries = [...map.entries()].sort((x, y) => y[0].length - x[0].length);
  const fix = (text: string): string => {
    let out = text;
    for (const [from, to] of entries) {
      out = out.replace(new RegExp(`(?<![A-Za-z0-9])${from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z0-9])`, "g"), to);
    }
    return out;
  };
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return fix(v);
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, val]) => [fix(k), walk(val)]));
    return v;
  };
  return walk(JSON.parse(JSON.stringify(a))) as Analysis;
}
