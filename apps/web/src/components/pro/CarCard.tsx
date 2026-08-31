"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import CarImage from "@/components/CarImage";
import ScoreGauge from "@/components/pro/ScoreGauge";
import { primaryImage, imageSources, formatPriceDH } from "@/lib/pro";
import { saveFavorite, removeFavorite, loadFavoriteIds } from "@/lib/favorites";
import { setCompareSelection } from "@/lib/compare";
import { VEHICLES } from "@/data/vehicles";
import type { Vehicle } from "@/data/types";

export default function CarCard({
  vehicle,
  delay,
  favoriteMode = false,
  dataVid,
  onFavToggled,
}: {
  vehicle: Vehicle;
  delay?: 0 | 1 | 2 | 3 | 4;
  favoriteMode?: boolean;
  dataVid?: string;
  onFavToggled?: () => void;
}) {
  const router = useRouter();
  const [fav, setFav] = useState<Set<string>>(() =>
    typeof window === "undefined" ? new Set() : new Set(loadFavoriteIds())
  );

  const isFav = fav.has(vehicle.id);
  const delayClass = favoriteMode ? "" : `anim-delay-${Math.min(delay ?? 1, 4)}`;

  const open = () => router.push(`/vehicle/${encodeURIComponent(vehicle.id)}`);

  const toggleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFav) {
      removeFavorite(vehicle.id);
      setFav((p) => {
        const n = new Set(p);
        n.delete(vehicle.id);
        return n;
      });
    } else {
      saveFavorite(vehicle.id, {
        id: vehicle.id,
        title: vehicle.name,
        make: vehicle.make,
        model: vehicle.model,
        year: vehicle.year || new Date().getFullYear(),
        price: vehicle.priceNum,
        priceFormatted: vehicle.price || formatPriceDH(vehicle.priceNum),
        km: vehicle.km ?? 0,
        fuel: vehicle.fuel,
        city: vehicle.city || "Maroc",
        image: primaryImage(vehicle) || "",
        photos: vehicle.images,
        score: Math.round(vehicle.score * 10),
        source: vehicle.source || "Thiqti",
        url: vehicle.url || "",
        inventoryType: vehicle.inventoryType === "occasion" ? "used" : "new",
        bodyType: vehicle.body,
      });
      setFav((p) => {
        const n = new Set(p);
        n.add(vehicle.id);
        return n;
      });
    }
    onFavToggled?.();
  };

  const compareWithId = (e: React.MouseEvent) => {
    e.stopPropagation();
    const others = VEHICLES.filter(
      (v) => v.id !== vehicle.id && (v.body === vehicle.body || v.fuel === vehicle.fuel)
    );
    const pool = others.length >= 2 ? others : VEHICLES.filter((v) => v.id !== vehicle.id);
    setCompareSelection([vehicle.id, pool[0]?.id, pool[1]?.id].filter(Boolean) as string[]);
    router.push("/compare");
  };

  const imgStyle = useMemo<React.CSSProperties>(
    () =>
      ({
        background: `linear-gradient(135deg, ${vehicle.g1 || "#E0F2FE"}, ${vehicle.g2 || "#F0F6FF"})`,
      }) as React.CSSProperties,
    [vehicle.g1, vehicle.g2]
  );

  return (
    <div
      className={`card anim-up ${delayClass}`}
      data-vid={dataVid ?? vehicle.id}
      onClick={open}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") open();
      }}
      style={{ cursor: "pointer" }}
    >
      {favoriteMode && (
        <div className="card-fav" style={isFav ? { color: "var(--er)" } : undefined} onClick={toggleFav} role="button" tabIndex={-1} aria-label={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}>
          {isFav ? "\u2665" : "\u2661"}
        </div>
      )}
      <div className="card-img" style={{ height: favoriteMode ? 160 : 180, ...imgStyle }}>
        {vehicle.inventoryType && (
          <span className={vehicle.inventoryType === "neuf" ? "tag-neuf" : "tag-occasion"}>
            {vehicle.inventoryType === "neuf" ? "Neuf" : "Occasion"}
          </span>
        )}
        <CarImage
          src={primaryImage(vehicle, 400, 200)}
          sources={imageSources(vehicle, 400, 200)}
          alt={vehicle.name}
          make={vehicle.make}
          model={vehicle.model}
          bodyType={vehicle.body}
          className="car-img"
        />
        {vehicle.source && <span className="card-source">{vehicle.source}</span>}
      </div>
      <div className="card-body">
        <div className="card-title">{vehicle.name}</div>
        <div className="card-sub">{vehicle.sub}</div>
        <div className="card-price" style={{ marginBottom: 8 }}>
          {vehicle.price || formatPriceDH(vehicle.priceNum)}
        </div>
        <div className="card-foot">
          <div className="card-meta" style={{ marginBottom: 0 }}>
            <span className="gauge" style={{ width: 22, height: 22 }}>
              <ScoreGauge score={vehicle.score} size={22} />
            </span>
            <span className="score-val">{vehicle.score.toFixed(1)}</span>
            <span className="score-nb">{vehicle.nb}</span>
          </div>
          <div className="card-right">
            <div className="card-fav" style={{ position: "static", color: isFav ? "var(--er)" : undefined }} onClick={toggleFav} aria-label="Favori">
              {isFav ? "\u2665" : "\u2661"}
            </div>
              <div className="card-cmp" title="Comparer" onClick={compareWithId}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
              </svg>
            </div>
            {vehicle.url && (
              <a href={vehicle.url} target="_blank" rel="noopener noreferrer" className="card-link" onClick={(e) => e.stopPropagation()} title={`Voir l'annonce sur ${vehicle.source}`}>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            )}
          </div>
        </div>
        {favoriteMode && (
          <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
            <span className="btn btn-p btn-sm" style={{ flex: 1, textAlign: "center" }} onClick={(e) => { e.stopPropagation(); open(); }}>
              Voir la fiche
            </span>
            <span className="btn btn-s btn-sm" style={{ flex: 1, textAlign: "center" }} onClick={compareWithId}>
              Comparer
            </span>
            {vehicle.url && (
              <a href={vehicle.url} target="_blank" rel="noopener noreferrer" className="btn btn-source btn-sm" style={{ flex: 1, textAlign: "center" }} onClick={(e) => e.stopPropagation()}>
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 2 }}>
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                Annonce
              </a>
            )}
            {vehicle.whatsappHref && (
              <a href={vehicle.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm" style={{ flex: 1, textAlign: "center" }} onClick={(e) => e.stopPropagation()}>
                <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" style={{ marginRight: 2 }}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                </svg>
                WhatsApp
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}