"use client";

import Link from "next/link";

export default function ProFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span className="footer-brand">
          <span
            className="logo-mark"
            style={{ width: 26, height: 26, borderRadius: 8 }}
          >
            <svg width="14" height="14" viewBox="0 0 28 28">
              <path d="M7 14L14 7l7 7-7 7z" fill="white" />
            </svg>
          </span>
          THIQTI
        </span>
        <span className="footer-meta">&copy; 2026 Volund Ventures SARL — Recherche automobile intelligente au Maroc</span>
        <div className="footer-links">
          <Link href="/results">Explorer</Link>
          <Link href="/compare">Comparer</Link>
          <Link href="/assistant">Assistant</Link>
        </div>
      </div>
    </footer>
  );
}