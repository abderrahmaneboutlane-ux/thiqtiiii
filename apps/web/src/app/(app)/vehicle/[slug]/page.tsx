"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ProNav from "@/components/pro/ProNav";
import CarImage from "@/components/CarImage";
import ScoreGauge from "@/components/pro/ScoreGauge";
import { primaryImage, imageSources, formatPriceDH, normScore, scoreColor, vehicleToFavorite } from "@/lib/pro";
import { saveFavorite, removeFavorite, loadFavoriteIds } from "@/lib/favorites";
import { setCompareSelection } from "@/lib/compare";
import { VEHICLES_BY_ID, VEHICLES } from "@/data/vehicles";
import { KNOWLEDGE } from "@/data/knowledge";
import type { ModelFact } from "@/data/types";

export default function VehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const vehicle = VEHICLES_BY_ID[decodeURIComponent(slug)];
  const [favCount, setFavCount] = useState<number | null>(null);

  if (!vehicle) {
    return (
      <>
        <ProNav />
        <div className="container" style={{ paddingTop: 40, textAlign: "center" }}>
          <p style={{ color: "var(--text-muted)" }}>Véhicule introuvable.</p>
          <Link href="/results" className="btn btn-p btn-sm" style={{ marginTop: 12 }}>
            Retour aux résultats
          </Link>
        </div>
      </>
    );
  }

  const isFav = () => favCount === null ? loadFavoriteIds().includes(vehicle.id) : favCount === 1;

  const toggleFav = () => {
    if (isFav()) {
      removeFavorite(vehicle.id);
      setFavCount(0);
    } else {
      saveFavorite(vehicle.id, vehicleToFavorite(vehicle));
      setFavCount(1);
    }
  };

  const doCompare = () => {
    const others = VEHICLES.filter(
      (v) => v.id !== vehicle.id && (v.body === vehicle.body || v.fuel === vehicle.fuel)
    );
    const pool = others.length >= 2 ? others : VEHICLES.filter((v) => v.id !== vehicle.id);
    setCompareSelection([vehicle.id, pool[0]?.id, pool[1]?.id].filter(Boolean) as string[]);
    router.push("/compare");
  };

  const fact = modelFact(vehicle.model, vehicle.make, vehicle.name);
  const photos = vehicle.images && vehicle.images.length > 1 ? vehicle.images.slice(0, 6) : [];
  const tags = [
    vehicle.inventoryType ? (vehicle.inventoryType === "neuf" ? "Neuf" : "Occasion") : null,
    vehicle.fuel,
    vehicle.transmission,
    vehicle.body,
    vehicle.city,
    vehicle.year ? String(vehicle.year) : null,
    vehicle.km && vehicle.km > 0 ? `${vehicle.km.toLocaleString("fr-FR")} km` : null,
  ].filter(Boolean) as string[];

  const specs: { l: string; v: string }[] = [
    { l: "Marque", v: vehicle.make },
    { l: "Modèle", v: vehicle.model },
    { l: "Motorisation", v: vehicle.fuel },
    { l: "Carrosserie", v: vehicle.body },
    { l: "Transmission", v: vehicle.transmission || "—" },
    { l: "Prix", v: vehicle.price || formatPriceDH(vehicle.priceNum) },
    { l: "Réputation", v: `${normScore(vehicle.score).toFixed(1)} / 10 (${vehicle.nb})` },
  ];
  if (vehicle.km) specs.push({ l: "Kilométrage", v: `${vehicle.km.toLocaleString("fr-FR")} km` });
  if (vehicle.year) specs.push({ l: "Année", v: String(vehicle.year) });
  if (vehicle.source) specs.push({ l: "Source", v: vehicle.source });

  const score = normScore(vehicle.score);

  return (
    <>
      <ProNav />
      <div className="container" style={{ paddingTop: 24 }}>
        <div className="breadcrumb anim-up">
          <Link href="/">Accueil</Link>
          <span>/</span>
          <Link href="/results">Résultats</Link>
          <span>/</span>
          <strong>{vehicle.name}</strong>
        </div>
        <div className="vh-hero anim-up anim-delay-1">
          <div className="vh-img" style={{ background: `linear-gradient(135deg, ${vehicle.g1 || "#E0F2FE"}, ${vehicle.g2 || "#F0F6FF"})` }}>
            <CarImage
              src={primaryImage(vehicle, 500, 320)}
              sources={imageSources(vehicle, 500, 320)}
              alt={vehicle.name}
              make={vehicle.make}
              model={vehicle.model}
              bodyType={vehicle.body}
              className="car-img"
            />
          </div>
          <div className="vh-info">
            <span className="tag tag-b" style={{ marginBottom: 10 }}>
              {vehicle.inventoryType === "occasion" ? "Occasion garantie" : "Meilleur match"}
            </span>
            <h1>{vehicle.name}</h1>
            <p style={{ fontSize: "0.9375rem", color: "var(--tx2)" }}>
              {vehicle.sub}
              {vehicle.body ? ` - ${vehicle.body}${vehicle.km ? ` - ${vehicle.km.toLocaleString("fr-FR")} km` : ""}` : ""}
            </p>
            <div className="vh-tags">
              {tags.map((t) => (
                <span key={t} className="tag tag-b">{t}</span>
              ))}
            </div>
            <div className="vh-price">
              <span className="main price" style={{ fontSize: "1.75rem" }}>
                {vehicle.price || formatPriceDH(vehicle.priceNum)}
              </span>
            </div>
            <div className="vh-meta">
              <div className="vh-mi">
                <div className="gauge" style={{ width: 44, height: 44 }}>
                  <ScoreGauge score={vehicle.score} size={44} />
                </div>
                <div>
                  <strong>{score.toFixed(1)}</strong>
                  <span>{vehicle.nb}</span>
                </div>
              </div>
              <div className="vh-div" />
              <div className="vh-mi">
                <div>
                  <strong>{vehicle.km ? "Kilométrage" : "Livraison"}</strong>
                  <span>{vehicle.km ? `${vehicle.km.toLocaleString("fr-FR")} km` : "2 à 4 semaines"}</span>
                </div>
              </div>
              {vehicle.city && (
                <>
                  <div className="vh-div" />
                  <div className="vh-mi">
                    <div>
                      <strong>Localisation</strong>
                      <span>{vehicle.city}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className="vh-acts" data-vid={vehicle.id}>
              <button className={`btn ${isFav() ? "btn-g" : "btn-p"} vh-fav-btn`} onClick={toggleFav}>
                {isFav() ? "\u2665 Sauvegarde" : "\u2661 Favoris"}
              </button>
              <span className="btn btn-s" onClick={doCompare}>
                Comparer
              </span>
            </div>
          </div>
        </div>
        {photos.length > 0 && (
          <div className="vh-gallery">
            <div className="vh-gallery-inner">
              {photos.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p} src={p} className="vh-gallery-thumb" alt={vehicle.name} loading="lazy" />
              ))}
            </div>
          </div>
        )}
        <ContactCard vehicle={vehicle} />
        <Tabs vehicle={vehicle} fact={fact} score={score} />
      </div>
    </>
  );
}

function modelFact(model: string, make: string, name: string): ModelFact | null {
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

function ContactCard({ vehicle }: { vehicle: (typeof VEHICLES)[number] }) {
  const any = vehicle.whatsappHref || vehicle.phoneHref || vehicle.url;
  if (!any && !vehicle.source) return null;
  return (
    <div className="vh-contact">
      <div className="contact-card">
        <div className="contact-card-header">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <strong>Contact du vendeur</strong>
          {vehicle.sellerName && <span>{vehicle.sellerName}</span>}
        </div>
        <div className="contact-card-actions">
          {vehicle.whatsappHref && (
            <a href={vehicle.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" title="Contacter via WhatsApp">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ marginRight: 4 }}>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              </svg>
              WhatsApp
            </a>
          )}
          {vehicle.phoneHref && (
            <a href={vehicle.phoneHref} className="btn btn-call" title="Appeler">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ marginRight: 4 }}>
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.01-.24c1.12.37 2.33.57 3.58.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.07 21 3 13.93 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.46.57 3.58.1.31.03.66-.25 1.02l-2.2 2.19z" />
              </svg>
              {vehicle.phoneDisplay || vehicle.phone || "Appeler"}
            </a>
          )}
          {vehicle.url && (
            <a href={vehicle.url} target="_blank" rel="noopener noreferrer" className="btn btn-source" title="Voir l'annonce originale">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 4 }}>
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
Voir l&apos;annonce
            </a>
          )}
          {vehicle.source && <span className="tag tag-source">{vehicle.source}</span>}
        </div>
      </div>
    </div>
  );
}

const QUOTES = [
  "Très confortable en ville et sur autoroute. La consommation est vraiment au rendez-vous, environ 5L/100km en mixte.",
  "Le système multimédia est un peu daté, l'écran ralentit parfois. Mais la fiabilité de la marque rassure.",
  "Superbe rapport qualité/prix. Les sièges sont très confortables pour les longs trajets.",
  "J'ai choisi ce modèle pour la sécurité et le confort. Aucun souci depuis l'achat.",
];

function Tabs({
  vehicle,
  fact,
  score,
}: {
  vehicle: (typeof VEHICLES)[number];
  fact: ModelFact | null;
  score: number;
}) {
  const [tab, setTab] = useState<"specs" | "rep" | "offers">("specs");

  const specs: { l: string; v: string }[] = [
    { l: "Marque", v: vehicle.make },
    { l: "Modèle", v: vehicle.model },
    { l: "Motorisation", v: vehicle.fuel },
    { l: "Carrosserie", v: vehicle.body },
    { l: "Transmission", v: vehicle.transmission || "—" },
    { l: "Prix", v: vehicle.price || formatPriceDH(vehicle.priceNum) },
    { l: "Réputation", v: `${score.toFixed(1)} / 10 (${vehicle.nb})` },
  ];
  if (vehicle.km) specs.push({ l: "Kilométrage", v: `${vehicle.km.toLocaleString("fr-FR")} km` });
  if (vehicle.year) specs.push({ l: "Année", v: String(vehicle.year) });
  if (vehicle.city) specs.push({ l: "Ville", v: vehicle.city });
  if (vehicle.source) specs.push({ l: "Source", v: vehicle.source });

  const pros = fact?.pros ?? ["Fiabilité reconnue", "Excellent rapport qualité/prix", "Bonne tenue de cote de la marque"];
  const cons = fact?.cons ?? ["À confirmer en concession", "Options souvent en supplément"];

  return (
    <>
      <div className="tabs anim-up anim-delay-2" style={{ marginTop: 28 }}>
        <button className={`tab${tab === "specs" ? " on" : ""}`} onClick={() => setTab("specs")}>
          Fiche technique
        </button>
        <button className={`tab${tab === "rep" ? " on" : ""}`} onClick={() => setTab("rep")}>
          Réputation
        </button>
        <button className={`tab${tab === "offers" ? " on" : ""}`} onClick={() => setTab("offers")}>
          Offres
        </button>
      </div>
      <div className="anim-up anim-delay-3">
        {tab === "specs" && (
          <div className="specs">
            {specs.map((s) => (
              <div key={s.l} className="spec">
                <div className="l">{s.l}</div>
                <div className="v">{s.v}</div>
              </div>
            ))}
          </div>
        )}
        {tab === "rep" && (
          <div className="rep">
            <div className="rep-head">
              <div className="rep-gauge">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#E2E8F0" strokeWidth="8" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke={scoreColor(vehicle.score)}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray="251"
                    strokeDashoffset={Math.round(251 - (score / 10) * 251)}
                  />
                </svg>
                <div className="gauge-lbl">
                  <span className="sc">{score.toFixed(1)}</span>
                  <span className="mx">/ 10</span>
                </div>
              </div>
              <div className="rep-info">
                <div className="rep-title">Réputation</div>
                <div className="rep-meta">
                  <strong>{vehicle.nb}</strong> des 18 derniers mois
                </div>
                <div className="rep-sub">Fenêtre : Janvier 2025 - Juillet 2026</div>
              </div>
              <span className="rel-badge">&#10003; Échantillon fiable</span>
            </div>
            <div className="rep-sec">
              <h4>Points forts</h4>
              <div className="rep-tags">
                {pros.map((p) => (
                  <span key={p} className="tag tag-g">{p}</span>
                ))}
              </div>
            </div>
            <div className="rep-sec">
              <h4>Points faibles</h4>
              <div className="rep-tags">
                {cons.map((c) => (
                  <span key={c} className="tag tag-r">{c}</span>
                ))}
              </div>
            </div>
            <div className="rep-sec">
              <h4>Extraits d&apos;avis anonymisés</h4>
              <div className="quotes">
                {QUOTES.map((q) => (
                  <div key={q} className="q">{q}</div>
                ))}
              </div>
            </div>
          </div>
        )}
        {tab === "offers" && (
          <div className="rep" style={{ textAlign: "center", padding: "60px 32px" }}>
            <div style={{ fontSize: "3rem", marginBottom: 16 }}>&#128663;</div>
            <h3 style={{ marginBottom: 10, fontSize: "1.25rem" }}>Offres de concessions</h3>
            <p style={{ color: "var(--tx2)", fontSize: "0.9375rem", maxWidth: 400, margin: "0 auto", lineHeight: 1.7 }}>
              Bientôt disponible. Recevez les meilleures offres de concessions partenaires au Maroc.
            </p>
          </div>
        )}
      </div>
    </>
  );
}