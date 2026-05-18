/**
 * Texas Family Code — vendored snapshot of the chapters Donna uses day 1.
 *
 * Source: https://statutes.capitol.texas.gov/?link=FA
 * Snapshot date: 2026-05-18
 * Refresh cadence: quarterly (manual update — see README).
 *
 * Scope (per product decision #5):
 *   Title 1 (General Provisions) — relevant marriage/divorce-adjacent sections
 *   Title 5 (Parent-Child Relationship) — SAPCR, conservatorship, mod, term, adoption
 *   Title 6 is referenced for child-support enforcement (touched via § 158/§ 232)
 *
 * Schema is intentionally simple and extensible: each entry has a stable
 * citation key ("FAM:6.301") for retrieval.
 */

export interface FamCodeSection {
  citation: string; // e.g. "TEX. FAM. CODE § 6.301"
  key: string; // e.g. "6.301"
  title: string;
  chapter: string;
  subchapter?: string;
  section: string;
  heading: string;
  text: string;
  // Tags used by retrieval to pre-filter by matter type
  tags: Array<
    | "divorce"
    | "custody"
    | "sapcr"
    | "modification"
    | "adoption"
    | "cps"
    | "support"
    | "venue"
    | "service"
    | "temp-orders"
    | "discovery"
    | "ucccjea"
    | "protective-order"
  >;
}

import { sections as raw } from "./sections";

export const TX_FAM_CODE: FamCodeSection[] = raw;

export function lookupByKey(key: string): FamCodeSection | undefined {
  return TX_FAM_CODE.find((s) => s.key === key);
}

export function searchByTag(
  tag: FamCodeSection["tags"][number],
): FamCodeSection[] {
  return TX_FAM_CODE.filter((s) => s.tags.includes(tag));
}

/**
 * Lightweight keyword retrieval — returns top N sections by overlap.
 * Not a vector DB. Good enough for one-day MVP retrieval over ~50 sections.
 */
export function retrieve(query: string, n = 5): FamCodeSection[] {
  const terms = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 3);
  if (terms.length === 0) return [];
  const scored = TX_FAM_CODE.map((s) => {
    const hay = `${s.heading} ${s.text} ${s.tags.join(" ")}`.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (hay.includes(t)) score += 1;
    }
    return { s, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((x) => x.s);
  return scored;
}
