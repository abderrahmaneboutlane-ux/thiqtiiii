"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProNav from "@/components/pro/ProNav";
import CarCard from "@/components/pro/CarCard";
import { VEHICLES } from "@/data/vehicles";
import { searchVehicles, sortHits, RESULT_PAGE_SIZE, type SortMode } from "@/lib/pro-search";

export default function ResultsPage() {
  return (
    <Suspense fallback={null}>
      <ResultsContent />
    </Suspense>
  );
}

const COLORS = [
  { hex: "#0F172A", name: "Noir" },
  { hex: "#F1F5F9", name: "Blanc" },
  { hex: "#EF4444", name: "Rouge" },
  { hex: "#3B82F6", name: "Bleu" },
  { hex: "#10B981", name: "Vert" },
];

const DEFAULT_Q = "SUV hybride confortable pour la famille, 350 000 DH";

function ResultsContent() {
  const router = useRouter();
  const sp = useSearchParams();
  const initialQ = sp.get("q")?.trim() ?? "";
  const fromChat = sp.get("from") === "chat";
  const cleared = initialQ !== "" || fromChat;

  const [q, setQ] = useState(initialQ || DEFAULT_Q);
  const [budget, setBudget] = useState(cleared ? 600000 : 380000);
  const [fuels, setFuels] = useState<string[]>(cleared ? [] : ["Hybride"]);
  const [trans, setTrans] = useState<string[]>(cleared ? [] : ["Automatique"]);
  const [bodies, setBodies] = useState<string[]>(cleared ? [] : ["SUV"]);
  const [places, setPlaces] = useState<string[]>([]);
  const [color, setColor] = useState(0);
  const [delivery, setDelivery] = useState("Tous delais");
  const [sort, setSort] = useState<SortMode>("pertinence");
  const [list, setList] = useState(false);
  const [page, setPage] = useState(1);

  const hits = useMemo(
    () =>
      sortHits(
        searchVehicles(VEHICLES, {
          q,
          budgetMax: budget >= 600000 ? 600000 : budget,
          fuels: fuels.map((f) => f.toLowerCase()),
          transmissions: trans.map((t) => t.toLowerCase()),
          bodies: bodies.map((b) => b.toLowerCase()),
        }),
        sort
      ),
    [q, budget, fuels, trans, bodies, sort]
  );

  const totalPages = Math.max(1, Math.ceil(hits.length / RESULT_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageHits = hits.slice((safePage - 1) * RESULT_PAGE_SIZE, safePage * RESULT_PAGE_SIZE);

  const toggle = (setter: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
    setter((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
    setPage(1);
  };

  const submitSearch = (next?: string) => {
    const s = (next ?? q).trim();
    setQ(s || DEFAULT_Q);
    setFuels([]);
    setTrans([]);
    setBodies([]);
    setBudget(600000);
    setSort("pertinence");
    setPage(1);
    router.replace(`/results${s ? `?q=${encodeURIComponent(s)}` : ""}`, { scroll: false });
  };

  const resetSidebar = () => {
    setFuels(["Hybride"]);
    setTrans(["Automatique"]);
    setBodies(["SUV"]);
    setBudget(380000);
    setColor(0);
    setDelivery("Tous delais");
    setPlaces([]);
    setSort("pertinence");
    setPage(1);
  };

  const goPage = (n: number) => {
    if (n < 1 || n > totalPages) return;
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <ProNav />
      <div className="container" style={{ paddingTop: 20 }}>
        <div
          className="search search-compact anim-up"
          style={{ marginBottom: 20, display: "flex", gap: 8, alignItems: "center" }}
        >
          <button className="btn btn-s btn-sm" style={{ flexShrink: 0 }} onClick={() => router.push("/")}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="m15 18-6-6 6-6" />
            </svg>{" "}
            Accueil
          </button>
          <svg width="16" height="16" fill="none" stroke="#94A3B8" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input type="text" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") submitSearch(); }} aria-label="Rechercher un véhicule" />
          <button className="btn btn-p btn-sm" onClick={() => submitSearch()}>
            Rechercher
          </button>
        </div>
        <div className="results-top anim-up anim-delay-1">
          <div>
            <strong>{hits.length}</strong> {hits.length > 1 ? "véhicules correspondent" : "véhicule correspond"} à votre recherche
          </div>
          <div className="sort-bar">
            <div className="view-tog">
              <div className={`vt${!list ? " on" : ""}`} onClick={() => setList(false)} title="Grille">
                <svg width="12" height="12" viewBox="0 0 16 16">
                  <rect width="7" height="7" rx="1.5" fill="#0F172A" />
                  <rect x="9" width="7" height="7" rx="1.5" fill="#0F172A" />
                  <rect y="9" width="7" height="7" rx="1.5" fill="#0F172A" />
                  <rect x="9" y="9" width="7" height="7" rx="1.5" fill="#0F172A" />
                </svg>
              </div>
              <div className={`vt${list ? " on" : ""}`} onClick={() => setList(true)} title="Liste">
                <svg width="12" height="12" viewBox="0 0 16 16">
                  <rect y="1" width="16" height="3" rx="1.5" fill="#94A3B8" />
                  <rect y="6.5" width="16" height="3" rx="1.5" fill="#94A3B8" />
                  <rect y="12" width="16" height="3" rx="1.5" fill="#94A3B8" />
                </svg>
              </div>
            </div>
            <select
              className="sort-sel"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortMode);
                setPage(1);
              }}
            >
              <option value="pertinence">Pertinence</option>
              <option value="price-asc">Prix croissant</option>
              <option value="reputation">Meilleure réputation</option>
            </select>
          </div>
        </div>
        <div className="results-grid">
          <div>
            <div className={`results-list${list ? " list-mode" : ""}`}>
              {pageHits.map((hit, i) => (
                <CarCard
                  key={hit.v.id}
                  vehicle={hit.v}
                  delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
                />
              ))}
            </div>
            {hits.length > RESULT_PAGE_SIZE && (
              <div className="pagination">
                <button className="pg-btn" disabled={safePage <= 1} onClick={() => goPage(safePage - 1)}>
                  Précédent
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                  if (totalPages > 7 && p > 2 && p < totalPages - 1 && Math.abs(p - safePage) > 1) {
                    if (p === 3 || p === totalPages - 2) return <span key={p} className="pg-info">...</span>;
                    if (p !== 3 && p !== totalPages - 2) return null;
                  }
                  return (
                    <button key={p} className={`pg-btn${p === safePage ? " active" : ""}`} onClick={() => goPage(p)}>
                      {p}
                    </button>
                  );
                })}
                <button className="pg-btn" disabled={safePage >= totalPages} onClick={() => goPage(safePage + 1)}>
                  Suivant
                </button>
              </div>
            )}
          </div>
          <div className="sidebar anim-up anim-delay-2">
            <div className="side-head">
              <h3>Affiner</h3>
              <span className="reset" onClick={resetSidebar}>Réinitialiser</span>
            </div>
            <label>Budget maximum</label>
            <input type="range" min="200000" max="600000" step="5000" value={budget} onChange={(e) => { setBudget(parseInt(e.target.value, 10)); setPage(1); }} />
            <div className="range-lbl">
              <span>200K</span>
              <strong>{Math.round(budget / 1000)} 000 DH</strong>
              <span>600K</span>
            </div>
            <label>Motorisation</label>
            <div className="chip-grp">
              {[{ v: "Hybride", l: "Hybride" }, { v: "Electrique", l: "Électrique" }, { v: "Diesel", l: "Diesel" }].map((f) => (
                <span key={f.v} className={`chip${fuels.includes(f.v) ? " on" : ""}`} onClick={() => { toggle(setFuels, f.v); apply(); }}>
                  {f.l}
                </span>
              ))}
            </div>
            <label>Transmission</label>
            <div className="chip-grp">
              {["Automatique", "Manuelle"].map((t) => (
                <span key={t} className={`chip${trans.includes(t) ? " on" : ""}`} onClick={() => { toggle(setTrans, t); apply(); }}>
                  {t}
                </span>
              ))}
            </div>
            <label>Carrosserie</label>
            <div className="chip-grp">
              {["SUV", "Berline", "Citadine"].map((b) => (
                <span key={b} className={`chip${bodies.includes(b) ? " on" : ""}`} onClick={() => { toggle(setBodies, b); apply(); }}>
                  {b}
                </span>
              ))}
            </div>
            <label>Couleur</label>
            <div className="color-row">
              {COLORS.map((c, i) => (
                <span
                  key={c.name}
                  className={`cdot${color === i ? " active" : ""}`}
                  style={{ background: c.hex }}
                  title={c.name}
                  onClick={() => setColor(i)}
                />
              ))}
            </div>
            <label>Délai de livraison</label>
            <select value={delivery} onChange={(e) => setDelivery(e.target.value)}>
              <option>Tous delais</option>
              <option>Moins de 2 semaines</option>
              <option>2 à 4 semaines</option>
              <option>Plus de 4 semaines</option>
            </select>
            <label>Places</label>
            <div className="chip-grp">
              {["5 places", "7 places"].map((p) => (
                <span key={p} className={`chip${places.includes(p) ? " on" : ""}`} onClick={() => toggle(setPlaces, p)}>
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );

  function apply() {
    setPage(1);
  }
}