"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function LogoMark({ size = 18 }: { size?: number }) {
  return (
    <span className="logo-mark" style={{ width: size, height: size }}>
      <svg width={Math.round(size * 0.5)} height={Math.round(size * 0.5)} viewBox="0 0 28 28">
        <path d="M7 14L14 7l7 7-7 7z" fill="white" opacity=".95" />
      </svg>
    </span>
  );
}

const NAV = [
  { id: "home", href: "/", label: "Accueil" },
  { id: "results", href: "/results", label: "Explorer" },
  { id: "compare", href: "/compare", label: "Comparer" },
  { id: "favorites", href: "/favorites", label: "Favoris" },
  { id: "assistant", href: "/assistant", label: "Assistant IA" },
];

function activeId(pathname: string): string {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/results") || pathname.startsWith("/search")) return "results";
  if (pathname.startsWith("/compare")) return "compare";
  if (pathname.startsWith("/favorites")) return "favorites";
  if (pathname.startsWith("/assistant")) return "assistant";
  if (pathname.startsWith("/vehicle")) return "results";
  return "home";
}

export function ProTopNav() {
  const pathname = usePathname();
  const active = activeId(pathname);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`topnav${scrolled ? " scrolled" : ""}`} role="navigation" aria-label="Navigation">
      <Link href="/" className="topnav-logo">
        <LogoMark />
        THIQTI
      </Link>
      <div className="topnav-links">
        {NAV.map((item) => (
          <Link key={item.id} href={item.href} data-nav={item.id} className={`tnl${active === item.id ? " on" : ""}`}>
            {item.label}
          </Link>
        ))}
      </div>
      <div className="topnav-cta">
        <Link href="/assistant" className="btn-topnav">
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" strokeLinecap="round">
            <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
          </svg>
          <span className="txt">Assistant IA</span>
        </Link>
      </div>
    </nav>
  );
}

const BNAV = [
  {
    id: "home",
    href: "/",
    label: "Accueil",
    icon: <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />,
  },
  {
    id: "results",
    href: "/results",
    label: "Explorer",
    icon: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </>
    ),
  },
  {
    id: "compare",
    href: "/compare",
    label: "Comparer",
    center: true,
    icon: <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />,
  },
  {
    id: "favorites",
    href: "/favorites",
    label: "Favoris",
    icon: <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />,
  },
  {
    id: "assistant",
    href: "/assistant",
    label: "Assistant",
    icon: <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />,
  },
];

export function ProBottomNav() {
  const pathname = usePathname();
  const active = activeId(pathname);

  return (
    <nav className="bottomnav" role="navigation" aria-label="Navigation principale">
      {BNAV.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          data-page={item.id}
          className={`bnav-item${item.center ? " bnav-center" : ""}${active === item.id ? " active" : ""}`}
        >
          {item.center && <span className="bnav-ring" />}
          <span className={`bnav-icon${item.center ? " bnav-icon-center" : ""}`}>
            <svg width={item.center ? 26 : 22} height={item.center ? 26 : 22} fill="none" stroke="currentColor" strokeWidth={item.center ? 2.2 : 2} viewBox="0 0 24 24">
              {item.icon}
            </svg>
          </span>
          <span className="bnav-label">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

export function ScrollTopBtn() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      className="scrolltop"
      title="Haut de page"
      aria-label="Haut de page"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
        <path d="M12 19V5m-6 6 6-6 6 6" />
      </svg>
    </button>
  );
}

export default function ProNav({ hideBottomNav = false }: { hideBottomNav?: boolean }) {
  return (
    <>
      <ProTopNav />
      {!hideBottomNav && <ProBottomNav />}
      <ScrollTopBtn />
    </>
  );
}