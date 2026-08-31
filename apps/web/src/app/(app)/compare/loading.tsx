export default function CompareLoading() {
  return (
    <div className="skeleton-page" aria-busy="true" aria-label="Chargement de la comparaison">
      <div className="skeleton skeleton-text w-40 skeleton-mb-lg" />
      <div className="skeleton-compare">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="skeleton skeleton-card" />
        ))}
      </div>
      <style>{`
        .skeleton-page { max-width: 1280px; margin: 0 auto; padding: 24px 16px; }
        .skeleton-mb-lg { height: 22px; margin-bottom: 16px; }
        .skeleton-compare { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
        .skeleton-card { height: 320px; }
        @media (max-width: 900px) { .skeleton-compare { grid-template-columns: 1fr; gap: 12px; } }
      `}</style>
    </div>
  );
}
