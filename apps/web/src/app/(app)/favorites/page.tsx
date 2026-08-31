"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ProNav from "@/components/pro/ProNav";
import CarCard from "@/components/pro/CarCard";
import { loadFavoriteIds } from "@/lib/favorites";
import { setCompareSelection } from "@/lib/compare";
import { VEHICLES_BY_ID } from "@/data/vehicles";
import type { Vehicle } from "@/data/types";

export default function FavoritesPage() {
  const router = useRouter();
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIds(loadFavoriteIds());
    setReady(true);
  }, []);

  const refresh = useCallback(() => setIds(loadFavoriteIds()), []);

  const cars: Vehicle[] = ids.map((id) => VEHICLES_BY_ID[id]).filter((v): v is Vehicle => Boolean(v));

  const compareFavs = () => {
    setCompareSelection(cars.slice(0, 6).map((c) => c.id));
    router.push("/compare");
  };

  return (
    <>
      <ProNav />
      <div className="container" style={{ paddingTop: 28 }}>
        <div className="sec-head anim-up" style={{ marginBottom: 22 }}>
          <div className="sec-eyebrow">Favoris</div>
          <h1 style={{ fontSize: "1.75rem", margin: 0 }}>Mes véhicules sauvegardés</h1>
          <p className="fav-count" style={{ color: "var(--tx2)", marginTop: 6 }}>
            {ready && ids.length === 0
              ? "0 véhicule sauvegardé"
              : `${ids.length} véhicule${ids.length > 1 ? "s" : ""} sauvegardé${ids.length > 1 ? "s" : ""} - Stockage local, aucun compte requis`}
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/results" className="btn btn-p btn-sm">
              Afficher les résultats
            </Link>
            {cars.length >= 2 && (
              <span className="btn btn-s btn-sm" onClick={compareFavs}>
                Comparer la sélection ({cars.length})
              </span>
            )}
          </div>
        </div>
        {ready && cars.length === 0 && (
          <div className="fav-empty" style={{ textAlign: "center", padding: "70px 24px", borderRadius: 16, border: "1px dashed var(--border, #E2E8F0)" }}>
            <div style={{ fontSize: "3rem", marginBottom: 14 }}>&#128151;</div>
            <h3 style={{ marginBottom: 8 }}>Aucun favori pour le moment</h3>
            <p style={{ color: "var(--tx2)", maxWidth: 380, margin: "0 auto 18px", lineHeight: 1.7 }}>
              Touchez le cœur sur une fiche pour la retrouver ici, même plus tard. Tout est stocké sur votre appareil.
            </p>
            <Link href="/results" className="btn btn-p">
              Découvrir les résultats
            </Link>
          </div>
        )}
        {cars.length > 0 && (
          <div className="fav-grid anim-up anim-delay-1">
            {cars.map((v) => (
              <CarCard key={v.id} vehicle={v} favoriteMode dataVid={`fav-${v.id}`} onFavToggled={refresh} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}