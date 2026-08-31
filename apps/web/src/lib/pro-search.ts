import { normalizeText, tokenize, pickBudget } from "@/lib/pro";
import type { Vehicle } from "@/data/types";

/* ---------- Recherche plein texte ---------- */

function inText(hay: string, token: string): boolean {
  return hay.indexOf(token) !== -1;
}

export function matchScore(v: Vehicle, toks: string[]): number {
  if (toks.length === 0) return 1;
  const hay = { make: normalizeText(v.make), model: normalizeText(v.model), name: normalizeText(v.name), fuel: normalizeText(v.fuel), body: normalizeText(v.body), desc: normalizeText(v.desc) };
  let s = 0;
  for (const t of toks) {
    if (inText(hay.model, t)) s += 30;
    else if (inText(hay.make, t)) s += 22;
    else if (inText(hay.name, t)) s += 18;
    if (inText(hay.fuel, t)) s += 12;
    if (inText(hay.body, t)) s += 10;
    if (inText(hay.desc, t)) s += 6;
  }
  return s;
}

export interface SearchParams {
  q: string;
  budgetMax: number | null;
  fuels: string[];
  transmissions: string[];
  bodies: string[];
}

export type SortMode = "pertinence" | "price-asc" | "reputation";

export interface ScoredHit {
  v: Vehicle;
  m: number;
}

export function searchVehicles(list: Vehicle[], params: SearchParams): ScoredHit[] {
  const toks = tokenize(params.q);
  const budgetFromQuery = pickBudget(params.q);
  const budgetMax = params.budgetMax ?? budgetFromQuery;

  const hits = list
    .map((v) => {
      const priceOk = budgetMax == null || v.priceNum <= budgetMax;
      if (!priceOk) return null;
      const m = matchScore(v, toks);
      if (toks.length > 0 && m <= 0) return null;
      return { v, m };
    })
    .filter((x): x is ScoredHit => x !== null);

  for (const f of params.fuels) {
    if (!f) continue;
    for (let i = hits.length - 1; i >= 0; i--) {
      if (normalizeText(hits[i].v.fuel) !== f && hits[i].v.fuel !== f) hits.splice(i, 1);
    }
  }
  for (const t of params.transmissions) {
    if (!t) continue;
    for (let i = hits.length - 1; i >= 0; i--) {
      const tr = normalizeText(hits[i].v.transmission || "");
      if (tr !== t && hits[i].v.transmission !== t) hits.splice(i, 1);
    }
  }
  for (const b of params.bodies) {
    if (!b) continue;
    for (let i = hits.length - 1; i >= 0; i--) {
      if (normalizeText(hits[i].v.body) !== b && hits[i].v.body !== b) hits.splice(i, 1);
    }
  }

  let sorted = hits;
  if (params.q.trim() === "" && params.budgetMax == null) {
    sorted = [...hits].sort((a, b) => b.v.score - a.v.score);
  } else {
    sorted = [...hits].sort((a, b) => b.m - a.m || b.v.score - a.v.score);
  }

  if (params.q.trim() === "" && sorted.length > 0 && !params.fuels.length) {
    /* rien à faire */
  }

  return sorted;
}

export function sortHits(hits: ScoredHit[], mode: SortMode): ScoredHit[] {
  const arr = [...hits];
  if (mode === "price-asc") arr.sort((a, b) => a.v.priceNum - b.v.priceNum);
  else if (mode === "reputation") arr.sort((a, b) => b.v.score - a.v.score);
  else arr.sort((a, b) => b.m - a.m || b.v.score - a.v.score);
  return arr;
}

export const RESULT_PAGE_SIZE = 4;