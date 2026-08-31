import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const SRC = "C:/Users/cucu4/Desktop/thiqti_pro.html";
const OUT_DIR = join(import.meta.dirname ?? dirname(new URL(import.meta.url).pathname), "../src/data");

const html = readFileSync(SRC, "utf8");

function findToken(text, token) {
  const i = text.indexOf(token);
  if (i < 0) throw new Error("Token introuvable: " + token);
  return i;
}

function sliceBalanced(text, token, openChar, closeChar) {
  const start = findToken(text, token);
  const openIndex = start + token.length - 1;
  if (text[openIndex] !== openChar) throw new Error("Mauvais token d'ouverture: " + token);
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = openIndex; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === openChar) depth++;
    else if (ch === closeChar) {
      depth--;
      if (depth === 0) return text.slice(openIndex, i + 1);
    }
  }
  throw new Error("Crochet non fermé: " + token);
}

function evalJs(src) {
  return new Function(`return (${src});`)();
}

const carsJs = sliceBalanced(html, "var CARS=[", "[", "]");
const realJs = sliceBalanced(html, "window.REAL_CARS_INLINE=[", "[", "]");
const CARS = evalJs(carsJs);
const REAL = evalJs(realJs);

function parsePrice(price) {
  if (typeof price === "number") return Math.round(price);
  const m = String(price || "").replace(/\s+/g, "").match(/\d+/);
  return m ? parseInt(m[0], 10) : 0;
}

function normalizeScore(s) {
  const n = parseFloat(s);
  if (Number.isNaN(n)) return 0;
  return n > 10 ? Math.round((n / 10) * 10) / 10 : n;
}

const normCar = (c) => {
  const priceNum = typeof c.priceNum === "number" ? c.priceNum : parsePrice(c.price);
  const sub = c.sub || "";
  let transmission = c.transmission;
  if (!transmission) {
    transmission = /[Aa]utomatique/.test(sub)
      ? "Automatique"
      : /[Mm]anuelle/.test(sub)
        ? "Manuelle"
        : undefined;
  }
  let year = c.year;
  if (!year) {
    const m = sub.match(/^(\d{4})/);
    if (m) year = parseInt(m[1], 10);
  }
  const isNeuf = /neuf/i.test(c.name || "") || /neuf/i.test(c.desc || "");
  return {
    priceNum,
    score: normalizeScore(c.score),
    transmission,
    year,
    inventoryType: c.inventoryType || (isNeuf ? "neuf" : undefined),
  };
};

function merge() {
  const byKey = new Map();
  for (const c of CARS) byKey.set(c.id, c);
  const key = (make, model) =>
    `${String(make || "").toLowerCase()}_${String(model || "").toLowerCase().replace(/\s+/g, "")}`;
  for (const r of REAL) {
    const k = key(r.make, r.model);
    const existing =
      byKey.get(r.id) ||
      byKey.get(`${r.make.toLowerCase()}_${r.model.toLowerCase()}`) ||
      byKey.get(k);
    if (existing) {
      byKey.set(existing.id, { ...existing, ...r, id: existing.id });
    } else {
      byKey.set(r.id, r);
    }
  }
  return [...byKey.values()];
}

const merged = merge().map((c) => ({
  id: c.id,
  name: c.name,
  sub: c.sub || "",
  price: c.price || "",
  priceNum: normCar(c).priceNum,
  score: normCar(c).score,
  nb: c.nb || "",
  make: c.make || "",
  model: c.model || "",
  fuel: c.fuel || "",
  body: c.body || "",
  img: c.img || "",
  desc: c.desc || "",
  g1: c.g1 || undefined,
  g2: c.g2 || undefined,
  fill: c.fill || undefined,
  url: c.url || undefined,
  image: c.image || undefined,
  images: Array.isArray(c.images) && c.images.length > 0 ? c.images : undefined,
  city: c.city || undefined,
  km: typeof c.km === "number" ? c.km : undefined,
  year: normCar(c).year,
  transmission: normCar(c).transmission,
  source: c.source || undefined,
  inventoryType: normCar(c).inventoryType,
  phone: c.phone ?? undefined,
  phoneDisplay: c.phoneDisplay ?? undefined,
  phoneHref: c.phoneHref ?? undefined,
  whatsappHref: c.whatsappHref ?? undefined,
  sellerName: c.sellerName ?? undefined,
}));

/* ---- Extract KB (knowledge base dict) ---- */
function extractKnowledge() {
  const token = "var CAR_KB={";
  const start = findToken(html, token);
  const openIndex = start + token.length - 1;
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = openIndex; i < html.length; i++) {
    const ch = html[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return evalJs(html.slice(openIndex, i + 1));
    }
  }
  return {};
}

const rawKB = extractKnowledge();
const KNOWLEDGE = {};
for (const [k, v] of Object.entries(rawKB)) {
  if (v && typeof v === "object" && Array.isArray(v.pros)) {
    KNOWLEDGE[k] = { pros: v.pros, cons: v.cons || [], verdict: v.verdict || "" };
  }
}

/* ---- Extract search data (stop words + darija map) ---- */
const stopJs = sliceBalanced(html, "var stopWords=[", "[", "]");
const darijaJs = sliceBalanced(html, "var darijaMap={", "{", "}");
const STOP_WORDS = evalJs(stopJs);
const DARIJA_MAP = evalJs(darijaJs);

mkdirSync(OUT_DIR, { recursive: true });

const TYPES = `export interface Vehicle {
  id: string;
  name: string;
  sub: string;
  price: string;
  priceNum: number;
  score: number;
  nb: string;
  make: string;
  model: string;
  fuel: string;
  body: string;
  img: string;
  desc: string;
  g1?: string;
  g2?: string;
  fill?: string;
  url?: string;
  image?: string;
  images?: string[];
  city?: string;
  km?: number;
  year?: number;
  transmission?: string;
  source?: string;
  inventoryType?: "neuf" | "occasion";
  phone?: string | null;
  phoneDisplay?: string | null;
  phoneHref?: string | null;
  whatsappHref?: string | null;
  sellerName?: string | null;
}

export interface ModelFact {
  pros: string[];
  cons: string[];
  verdict: string;
}
`;

const json = (v) => JSON.stringify(v, null, 0);
const vehiclesTs = `import type { Vehicle } from "./types";

export const VEHICLES: Vehicle[] = ${json(merged)};

const byId: Record<string, Vehicle> = {};
for (const v of VEHICLES) byId[v.id] = v;
export const VEHICLES_BY_ID: Record<string, Vehicle> = byId;
`;

const knowledgeTs = `import type { ModelFact } from "./types";

export const KNOWLEDGE: Record<string, ModelFact> = ${json(KNOWLEDGE)};
`;

const searchDataTs = `export const STOP_WORDS: string[] = ${json(STOP_WORDS)};

export const DARIJA_MAP: Record<string, string> = ${json(DARIJA_MAP)};
`;

writeFileSync(join(OUT_DIR, "types.ts"), TYPES, "utf8");
writeFileSync(join(OUT_DIR, "vehicles.ts"), vehiclesTs, "utf8");
writeFileSync(join(OUT_DIR, "knowledge.ts"), knowledgeTs, "utf8");
writeFileSync(join(OUT_DIR, "search-data.ts"), searchDataTs, "utf8");

console.log("CARS:", CARS.length, "- REAL:", REAL.length, "- merged:", merged.length);
console.log("KNOWLEDGE entries:", Object.keys(KNOWLEDGE).length);
console.log("STOP_WORDS:", STOP_WORDS.length, "- DARIJA_MAP:", Object.keys(DARIJA_MAP).length);
console.log("vehicles.ts bytes:", Buffer.byteLength(vehiclesTs, "utf8"));