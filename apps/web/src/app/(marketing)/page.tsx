"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ProNav from "@/components/pro/ProNav";
import ProFooter from "@/components/pro/ProFooter";
import HeroCar from "@/components/pro/HeroCar";
import { useReveal } from "@/lib/useReveal";

const BRANDS = ["Dacia", "Renault", "Peugeot", "Volkswagen", "Toyota", "Hyundai", "Kia", "MG", "BYD", "Mercedes-Benz"];

const CATS = [
  {
    q: "SUV familial",
    title: "SUV & Familiale",
    desc: "Espace, sécurité et confort pour toute la famille, en ville comme sur autoroute.",
    mod: "blue",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 002 14v2c0 .6.4 1 1 1h2" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
        <path d="M9 17h6" />
      </svg>
    ),
  },
  {
    q: "Citadine economique",
    title: "Citadine",
    desc: "Agile et économique : la solution maline pour la ville et les petits trajets.",
    mod: "green",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11M5 11h14M5 11a2 2 0 00-2 2v3h18v-3a2 2 0 00-2-2" />
        <circle cx="7.5" cy="15.5" r=".8" />
        <circle cx="16.5" cy="15.5" r=".8" />
      </svg>
    ),
  },
  {
    q: "Voiture electrique",
    title: "Électrique & Hybride",
    desc: "Le futur arrive au Maroc : autonomie réelle, bonus écologique et silence.",
    mod: "purple",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    q: "Berline automatique confort",
    title: "Berline premium",
    desc: "Confort autoroute, finition soignée et image : l'art de rouler serein.",
    mod: "amber",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M4 16v-3.5a2 2 0 01.5-1.3L7 8.5A3 3 0 019.4 7h5.2a3 3 0 012.4 1.5l2.5 2.7a2 2 0 01.5 1.3V16M4 16h16M4 16a1 1 0 001 1h1a1 1 0 001-1m11 0a1 1 0 001 1h1a1 1 0 001-1m-13 0h8" />
      </svg>
    ),
  },
];

const STEPS = [
  {
    n: 1,
    title: "Décrivez votre besoin",
    desc: "Parlez naturellement à Thiqti : « Bghit SUV dial mazout, 250 000 DH ». Français, darija ou arabizi, il comprend tout.",
  },
  {
    n: 2,
    title: "L'IA affine et analyse",
    desc: "Le conseiller pose les bonnes questions (budget, usage, carburant), puis note chaque véhicule sur fiabilité, prix et avis propriétaires.",
  },
  {
    n: 3,
    title: "Comparez et contactez",
    desc: "Comparez côte à côte, mettez en favori, puis contactez le vendeur directement via WhatsApp ou l'annonce officielle.",
  },
];

const CHIPS = [
  { q: "SUV hybride 350000 DH", icon: <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />, label: "SUV hybride" },
  { q: "Berline automatique", icon: <path d="M8 12l2 2 4-4" />, label: "Berline auto" },
  { q: "Pick-up diesel", icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />, label: "Pick-up diesel" },
  { q: "Voiture electrique", icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />, label: "100% Électrique" },
];

export default function HomePage() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const heroRef = useRef<HTMLElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const trustRef = useRef<HTMLDivElement | null>(null);
  const brandsRef = useReveal<HTMLDivElement>();
  const catsRef = useReveal<HTMLDivElement>();
  const stepsRef = useReveal<HTMLDivElement>();
  const ctaRef = useReveal<HTMLDivElement>();

  useEffect(() => {
    const hero = heroRef.current;
    const stage = tiltRef.current;
    if (!hero || !stage) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        stage.style.transform = `rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`;
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      stage.style.transform = "";
    };
    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const el = trustRef.current;
    if (!el) return;
    const nums = Array.from(el.querySelectorAll<HTMLElement>("[data-count]"));
    if (!nums.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries, obs) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        obs.disconnect();
        const dur = 900;
        for (const n of nums) {
          const to = Number(n.dataset.count || 0);
          if (reduce) {
            n.textContent = `${to.toLocaleString("fr-FR")}+`;
            continue;
          }
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / dur);
            const v = Math.round(to * (1 - Math.pow(1 - p, 3)));
            n.textContent = `${v.toLocaleString("fr-FR")}+`;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (query: string) => {
    const s = query.trim();
    if (s) router.push(`/results?q=${encodeURIComponent(s)}`);
  };

  const mic = () => {
    type SpeechRec = new () => {
      lang: string;
      interimResults: boolean;
      onresult: ((event: SpeechRecognitionEvent) => void) | null;
      start(): void;
    };
    const w = window as unknown as { SpeechRecognition?: SpeechRec; webkitSpeechRecognition?: SpeechRec };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      router.push("/results");
      return;
    }
    const rec = new SR();
    rec.lang = "fr-FR";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const t = e.results[0][0].transcript as string;
      setQ(t);
      go(t);
    };
    rec.start();
  };

  return (
    <>
      <ProNav />
      <section className="hero" ref={heroRef}>
        <div className="hero-mesh" />
        <div className="hero-grid-bg" />
        <div className="hero-split">
          <div className="hero-card">
            <div className="tagline">
              <span className="dot" /> Conseiller automobile IA &middot; Maroc
            </div>
            <h1>
              Trouvez votre voiture
              <br />
              <em>idéale</em>
            </h1>
            <p className="sub">
              Décrivez votre projet en français ou en darija : l&apos;assistant Thiqti pose les bonnes questions, analyse
              1700+ véhicules neufs et d&apos;occasion, puis vous oriente vers le meilleur choix.
            </p>
            <div className="hero-search">
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") go(q);
                }}
                placeholder="Ex : SUV hybride familial, 350 000 DH..."
                aria-label="Rechercher une voiture"
              />
              <button className="hs-mic" title="Recherche vocale" aria-label="Recherche vocale" onClick={mic}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="9" y="1" width="6" height="12" rx="3" />
                  <path d="M5 10a7 7 0 0014 0M12 17v4M8 21h8" />
                </svg>
              </button>
              <button className="hs-go" onClick={() => go(q)}>
                Rechercher
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </button>
            </div>
            <div className="hero-chips">
              {CHIPS.map((c) => (
                <span key={c.label} className="chip" onClick={() => go(c.q)}>
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {c.icon}
                  </svg>{" "}
                  {c.label}
                </span>
              ))}
            </div>
            <div className="hero-trust" ref={trustRef}>
              <div className="ht-item">
                <div>
                  <div className="ht-n" data-count="1700">1700+</div>
                  <div className="ht-l">Véhicules analysés</div>
                </div>
              </div>
              <div className="ht-sep" />
              <div className="ht-item">
                <div>
                  <div className="ht-n" data-count="15000">15 000+</div>
                  <div className="ht-l">Avis vérifiés</div>
                </div>
              </div>
              <div className="ht-sep" />
              <div className="ht-item">
                <div>
                  <div className="ht-n">FR &middot; Darija</div>
                  <div className="ht-l">Assistant bilingue</div>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-car-tilt" ref={tiltRef}>
            <HeroCar />
          </div>
        </div>
      </section>

      <section className="home-sec">
        <div className="sec-container">
          <div className="sec-head">
            <div className="sec-eyebrow">Marques populaires</div>
            <h2>Explorez par constructeur</h2>
            <p>Les marques les plus recherchées du marché marocain, du meilleur rapport qualité-prix au premium.</p>
          </div>
          <div className="brands-grid rv-group" ref={brandsRef}>
            {BRANDS.map((b, i) => (
              <button key={b} className="brand-pill" style={{ "--i": i } as React.CSSProperties} onClick={() => go(b)}>
                {b}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="home-sec alt">
        <div className="sec-container">
          <div className="sec-head">
            <div className="sec-eyebrow">Catégories</div>
            <h2>Quel usage pour votre prochaine voiture&nbsp;?</h2>
            <p>Chaque catégorie est notée par notre IA : fiabilité, consommation, confort et coût d&apos;usage au Maroc.</p>
          </div>
          <div className="cats-grid rv-group" ref={catsRef}>
            {CATS.map((c, i) => (
              <div key={c.title} className="cat-card" style={{ "--i": i } as React.CSSProperties} onClick={() => go(c.q)}>
                <div className={`cc-ico ${c.mod}`}>
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                    {c.icon}
                  </svg>
                </div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <span className="cc-go">
                  Explorer{" "}
                  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-sec">
        <div className="sec-container">
          <div className="sec-head">
            <div className="sec-eyebrow">Simple et rapide</div>
            <h2>Comment ça marche&nbsp;?</h2>
            <p>Trois étapes entre vous et la voiture idéale, guidées par notre assistant conversationnel.</p>
          </div>
          <div className="steps-grid rv-group" ref={stepsRef}>
            {STEPS.map((s) => (
              <div key={s.n} className="step-card" data-n={s.n} style={{ "--i": s.n - 1 } as React.CSSProperties}>
                <div className="step-num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-sec alt">
        <div className="sec-container">
          <div className="rv-group" ref={ctaRef} style={{ minWidth: 0 }}>
            <div className="cta-banner">
            <div className="cta-copy">
              <h2>Laissez le conseiller IA vous guider</h2>
              <p>
                Une conversation de 2 minutes suffit : usage, budget, carburant... Thiqti compose votre profil et vous
                propose les meilleures affaires du marché marocain.
              </p>
            </div>
            <Link href="/assistant" className="btn-cta-assistant">
              Démarrer avec l&apos;assistant
              <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          </div>
          </div>
        </div>
      </section>

      <ProFooter />
    </>
  );
}