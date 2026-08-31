import { STOP_WORDS, DARIJA_MAP } from "@/data/search-data";
import type { Vehicle } from "@/data/types";
import type { FavoriteCar } from "@/lib/favorites";

/* ---------- Normalisation texte ---------- */

export function normalizeText(s: string): string {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['\u2019]/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

const stopSet = new Set(STOP_WORDS);

export function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['\u2019]/g, " ")
    .split(/\s+/)
    .map((w) => {
      const cleaned = w.replace(/^[^\p{L}\p{N}]+/u, "").replace(/[^\p{L}\p{N}]+$/u, "");
      const darija = DARIJA_MAP[cleaned];
      return normalizeText(darija || cleaned);
    })
    .filter((w) => w.length > 0 && !stopSet.has(w));
}

/* ---------- Budget ---------- */

export function pickBudget(query: string): number | null {
  const digits = String(query || "").replace(/\s/g, "").match(/\d+/g);
  if (!digits) return null;
  for (const d of digits) {
    const n = parseInt(d, 10);
    if (n >= 50000) return n;
  }
  return null;
}

/* ---------- Prix / score ---------- */

export function formatPriceDH(n: number | null | undefined): string {
  if (n == null || Number.isNaN(n)) return "—";
  return `${n.toLocaleString("fr-FR").replace(/,/g, " ")} DH`;
}

export function normScore(score: string | number): number {
  const n = typeof score === "number" ? score : parseFloat(score);
  if (Number.isNaN(n)) return 0;
  return n > 10 ? n / 10 : n;
}

export function scoreColor(score: number): string {
  if (score >= 9) return "#059669";
  if (score >= 8) return "#10B981";
  if (score >= 7) return "#F59E0B";
  return "#EF4444";
}

export function scoreDashOffset(score: number): number {
  return Math.round(107 * (1 - Math.max(0, Math.min(10, score)) / 10));
}

/* ---------- Images ---------- */

const IMAGIN_STOP = new Set([
  "nouveau", "nouvelle", "new", "e", "tech", "hybrid", "hybride",
  "electrique", "electric", "ev", "classe",
]);

export function imaginFam(make: string, model: string): string {
  const m = String(model || "").toLowerCase();
  const toks = m.split(/\s+/);
  for (const t of toks) {
    if (!t) continue;
    if (IMAGIN_STOP.has(t)) continue;
    return /^[a-z]$/.test(t)
      ? (String(make || "").indexOf("mercedes") === 0 ? `${t}-class` : t)
      : t;
  }
  return String(m || "car").replace(/[^a-z0-9]/g, "") || "car";
}

export function imaginUrl(make: string, model: string, w = 400, h = 220): string {
  const mk = String(make || "car").toLowerCase();
  const fam = imaginFam(mk, model);
  return `https://cdn.imagin.studio/getimage?customer=hrjavascript-mastery&make=${encodeURIComponent(mk)}&modelFamily=${encodeURIComponent(fam)}&zoomType=fullscreen&angle=23&width=${w}&height=${h}`;
}

export function keywordImage(v: Vehicle, w = 400, h = 220): string {
  const k = String(v.img || `${v.make} ${v.model}`).trim() || "car";
  return `https://loremflickr.com/${w}/${h}/${encodeURIComponent(k)}`;
}

export function imageSources(v: Vehicle, w = 400, h = 220): string[] {
  const out: string[] = [];
  if (v.image && v.image.indexOf("http") === 0) out.push(v.image);
  for (const s of v.images || []) {
    if (s && s.indexOf("http") === 0 && !out.includes(s)) out.push(s);
  }
  out.push(keywordImage(v, w, h));
  return out;
}

export function primaryImage(v: Vehicle, w = 400, h = 220): string | undefined {
  if (v.image && v.image.indexOf("http") === 0) return v.image;
  if (v.images && v.images.length > 0 && v.images[0].indexOf("http") === 0) return v.images[0];
  return keywordImage(v, w, h);
}

/* ---------- Véhicule -> helpers ---------- */

export function inventoryLabel(v: Vehicle): { label: string; cls: string } | null {
  if (v.inventoryType === "neuf") return { label: "Neuf", cls: "tag tag-b" };
  if (v.inventoryType === "occasion") return { label: "Occasion", cls: "tag tag-o" };
  return null;
}

export function tagsOf(v: Vehicle): { label: string; cls: string }[] {
  const out: { label: string; cls: string }[] = [];
  if (v.fuel) out.push({ label: v.fuel, cls: "tag tag-b" });
  if (v.transmission) out.push({ label: v.transmission === "Automatique" ? "Auto" : v.transmission, cls: "tag tag-b" });
  if (v.body) out.push({ label: v.body, cls: "tag tag-b" });
  return out;
}

export function yearOf(v: Vehicle): number | null {
  if (v.year) return v.year;
  const m = (v.sub || "").match(/^(\d{4})/);
  return m ? parseInt(m[1], 10) : null;
}

export function vehicleToFavorite(v: Vehicle): FavoriteCar {
  return {
    id: v.id,
    title: v.name,
    make: v.make,
    model: v.model,
    year: v.year || new Date().getFullYear(),
    price: v.priceNum,
    priceFormatted: v.price || formatPriceDH(v.priceNum),
    km: v.km ?? 0,
    fuel: v.fuel,
    city: v.city || "Maroc",
    image: primaryImage(v) || "",
    photos: v.images,
    score: Math.round(v.score * 10),
    source: v.source || "Thiqti",
    url: v.url || "",
    inventoryType: v.inventoryType === "occasion" ? "used" : "new",
    bodyType: v.body,
  };
}

/* ---------- KPIs indicateurs ---------- */

export type ProService = "buy" | "sell" | "insurance" | "maintenance" | "charging";

export function serviceOrders(): { id: ProService; label: string; desc: string; icon: string }[] {
  return [
    { id: "buy", label: "Acheter", desc: "Neuf & occasion, garantie et reprise", icon: "car" },
    { id: "sell", label: "Vendre", desc: "Estimation gratuite en 2 minutes", icon: "tag" },
    { id: "insurance", label: "Assurance", desc: "Comparaison multi-contrats", icon: "shield" },
    { id: "maintenance", label: "Entretien", desc: "Garage et devis transparents", icon: "wrench" },
    { id: "charging", label: "Recharge", desc: "Bornes et solutions électriques", icon: "bolt" },
  ];
}