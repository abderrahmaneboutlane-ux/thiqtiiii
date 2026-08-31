"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProNav from "@/components/pro/ProNav";
import CarImage from "@/components/CarImage";
import { primaryImage, imageSources, normScore, scoreColor, formatPriceDH } from "@/lib/pro";
import { loadCompareIds, clearCompare } from "@/lib/compare";
import { VEHICLES_BY_ID } from "@/data/vehicles";
import { KNOWLEDGE } from "@/data/knowledge";
import type { Vehicle } from "@/data/types";

export default function ComparePage() {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIds(loadCompareIds());
    setReady(true);
  }, []);

  const cars = ids.map((id) => VEHICLES_BY_ID[id]).filter((v): v is Vehicle => Boolean(v));

  if (!ready) {
    return (
      <>
        <ProNav />
        <div className="container" style={{ paddingTop: 28 }} />
      </>
    );
  }

  if (cars.length < 2) {
    return (
      <>
        <ProNav />
        <div className="container" style={{ paddingTop: 28 }}>
          <div className="sec-head anim-up" style={{ marginBottom: 22 }}>
            <div className="sec-eyebrow">Comparateur</div>
            <h1 style={{ fontSize: "1.75rem", margin: 0 }}>Comparaison de véhicules</h1>
          </div>
          <div style={{ textAlign: "center", padding: "70px 24px", borderRadius: 16, border: "1px dashed var(--border, #E2E8F0)" }}>
            <div style={{ fontSize: "3rem", marginBottom: 14 }}>&#128264;</div>
            <h3 style={{ marginBottom: 8 }}>Sélectionnez au moins deux véhicules</h3>
            <p style={{ color: "var(--tx2)", maxWidth: 420, margin: "0 auto 18px", lineHeight: 1.7 }}>
              Rendez-vous sur les résultats et cliquez sur l&apos;icône comparateur d&apos;une fiche pour construire votre comparatif.
            </p>
            <Link href="/results" className="btn btn-p">
              Afficher les résultats
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <ProNav />
      <div className="container" style={{ paddingTop: 28 }}>
        <CompareTable cars={cars} onClear={() => { clearCompare(); setIds([]); }} />
      </div>
    </>
  );
}

function CompareTable({ cars, onClear }: { cars: Vehicle[]; onClear: () => void }) {
  const scores = cars.map((c) => Math.round(normScore(c.score) * 10) / 10);
  const prices = cars.map((c) => c.priceNum);
  const maxScore = Math.max(...scores);
  const minPrice = Math.min(...prices);
  const bestScoreIdx = scores.indexOf(maxScore);
  const bestPriceIdx = prices.indexOf(minPrice);
  const cols = cars.length + 1;

  const winner = cars[bestScoreIdx];
  const cheapest = cars[bestPriceIdx];

  const infos = cars.map((c) => modelFact(c.model, c.make, c.name));
  const anyInfo = infos.some(Boolean);

  const rows: { label: string; vals: string[]; best: number }[] = [
    { label: "Note IA", vals: cars.map((c) => `${normScore(c.score).toFixed(1)} / 10`), best: bestScoreIdx },
    { label: "Avis", vals: cars.map((c) => c.nb || "-"), best: -1 },
    { label: "Prix", vals: cars.map((c) => c.price || formatPriceDH(c.priceNum)), best: bestPriceIdx },
    { label: "Carburant", vals: cars.map((c) => c.fuel || "-"), best: -1 },
    { label: "Boîte", vals: cars.map((c) => c.transmission || "-"), best: -1 },
    { label: "Segment", vals: cars.map((c) => c.body || "-"), best: -1 },
    { label: "Année", vals: cars.map((c) => (c.year ? String(c.year) : "-")), best: -1 },
    {
      label: "Km",
      vals: cars.map((c) => (c.km ? `${c.km.toLocaleString("fr-FR")} km` : "-")),
      best: -1,
    },
    { label: "Ville", vals: cars.map((c) => c.city || "-"), best: -1 },
    { label: "Source", vals: cars.map((c) => c.source || "Thiqti"), best: -1 },
  ];

  return (
    <div className="anim-up">
      <div className="sec-head" style={{ marginBottom: 20 }}>
        <div className="sec-eyebrow">Comparateur</div>
        <h1 style={{ fontSize: "1.75rem", margin: 0 }}>Comparaison côte à côte</h1>
        <p style={{ color: "var(--tx2)", marginTop: 6 }}>
          {cars.length} véhicules comparés - Les écarts sont mis en évidence
        </p>
      </div>
      <div style={{ overflowX: "auto", borderRadius: 16, background: "var(--bg-card, #fff)", border: "1px solid var(--border-light, #E2E8F0)" }}>
        <table className="cmp-tbl">
          <thead>
            <tr>
              <th />
              {cars.map((c) => (
                <th key={c.id} className="c-hd">
                  <div className="c-hd-img" style={{ background: `linear-gradient(135deg, ${c.g1 || "#E0F2FE"}, ${c.g2 || "#F0F6FF"})` }}>
                    <CarImage
                      src={primaryImage(c, 400, 200)}
                      sources={imageSources(c, 400, 200)}
                      alt={c.model || c.make}
                      make={c.make}
                      model={c.model}
                      bodyType={c.body}
                      className="car-img"
                    />
                  </div>
                  <strong>{c.name}</strong>
                  <span>{c.price || formatPriceDH(c.priceNum)}</span>
                  {c.city && <span className="c-hd-city">{c.city}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="grp" colSpan={cols}>Caractéristiques</td>
            </tr>
            {rows.map((r) => (
              <tr key={r.label}>
                <td className="rl">{r.label}</td>
                {r.vals.map((v, i) => (
                  <td key={i} className={i === r.best ? "win" : ""}>{v || "-"}</td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="grp" colSpan={cols}>Score réputation</td>
            </tr>
            <tr>
              <td className="rl">Score IA</td>
              {cars.map((c, i) => (
                <td key={c.id} className={i === bestScoreIdx ? "win" : ""}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        border: `4px solid ${scoreColor(c.score)}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.8125rem",
                        fontWeight: 900,
                        color: scoreColor(c.score),
                      }}
                    >
                      {normScore(c.score).toFixed(1)}
                    </div>
                  </div>
                </td>
              ))}
            </tr>
            {anyInfo && (
              <>
                <tr>
                  <td className="grp" colSpan={cols}>Analyse IA</td>
                </tr>
                <tr>
                  <td className="rl">Points forts</td>
                  {infos.map((f, i) => (
                    <td key={i} style={{ fontSize: "0.8125rem" }}>
                      {f ? f.pros.map((p) => <div key={p} className="ai-li">&#10003; {p}</div>) : "-"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="rl">Inconvénients</td>
                  {infos.map((f, i) => (
                    <td key={i} style={{ fontSize: "0.8125rem" }}>
                      {f ? f.cons.map((p) => <div key={p} className="ai-li ai-li-no">&#10007; {p}</div>) : "-"}
                    </td>
                  ))}
                </tr>
              </>
            )}
            <tr>
              <td className="grp" colSpan={cols}>Contact & Actions</td>
            </tr>
            <tr>
              <td className="rl">Contacter</td>
              {cars.map((c) => (
                <td key={c.id}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <ContactStack c={c} />
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="cmp-sum">
        <strong>Résumé IA : </strong>
        {bestScoreIdx === bestPriceIdx ? (
          <>
            <b>{winner.name}</b> est le meilleur choix global avec le score le plus élevé (<b>{normScore(winner.score).toFixed(1)}/10</b>) et le prix le plus bas (<b>{winner.price}</b>).
          </>
        ) : (
          <>
            <b>{winner.name}</b> a le meilleur score (<b>{normScore(winner.score).toFixed(1)}/10</b>), tandis que <b>{cheapest.name}</b> est le plus abordable à <b>{cheapest.price}</b>.
            {prices[bestScoreIdx] - prices[bestPriceIdx] > 0 && (
              <> Écart de <b>{(prices[bestScoreIdx] - prices[bestPriceIdx]).toLocaleString("fr-FR")} DH</b> entre les deux.</>
            )}
          </>
        )}
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {cars.map((c) => (
          <Link key={c.id} href={`/vehicle/${encodeURIComponent(c.id)}`} className="btn btn-p btn-sm" style={{ cursor: "pointer" }}>
            Voir {c.name}
          </Link>
        ))}
      </div>

      <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link href="/results" className="btn btn-s btn-sm">
          Comparer d&apos;autres véhicules
        </Link>
        <span className="btn btn-sm" style={{ border: "1px solid var(--border-light, #E2E8F0)" }} onClick={onClear}>
          Réinitialiser la sélection
        </span>
      </div>
    </div>
  );
}

function modelFact(model: string, make: string, name: string) {
  const candidates = [
    model,
    `${make} ${model}`,
    name,
    name.replace(/ Neuf$/, ""),
    String(model).replace(/ (AT|CVT|GT|E-TECH|e-Power|Hybrid)$/i, ""),
    `${make} ${String(model).replace(/ (AT|CVT|GT|E-TECH|e-Power|Hybrid)$/i, "")}`,
  ];
  for (const c of candidates) {
    const f = KNOWLEDGE[c];
    if (f) return f;
  }
  return null;
}

function ContactStack({ c }: { c: Vehicle }) {
  if (!c.whatsappHref && !c.phoneHref && !c.url) {
    return <span style={{ color: "var(--tx2)" }}>Pas de contact</span>;
  }
  return (
    <>
      {c.whatsappHref && (
        <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm" style={{ textAlign: "center" }}>
          <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" style={{ marginRight: 2 }}>
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          </svg>
          WhatsApp
        </a>
      )}
      {c.phoneHref && (
        <a href={c.phoneHref} className="btn btn-call btn-sm" style={{ textAlign: "center" }}>
          <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" style={{ marginRight: 2 }}>
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.01-.24c1.12.37 2.33.57 3.58.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.07 21 3 13.93 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.46.57 3.58.1.31.03.66-.25 1.02l-2.2 2.19z" />
          </svg>
          {c.phoneDisplay || c.phone || "Appeler"}
        </a>
      )}
      {c.url && (
        <a href={c.url} target="_blank" rel="noopener noreferrer" className="btn btn-source btn-sm" style={{ textAlign: "center" }}>
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 2 }}>
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          Annonce
        </a>
      )}
    </>
  );
}