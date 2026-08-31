export default function ResultsLoading() {
  return (
    <div className="skeleton-page" aria-busy="true" aria-label="Chargement des résultats">
      <div className="skeleton skeleton-text w-40 skeleton-mb-lg" />
      <div className="skeleton skeleton-search" />
      <div className="skeleton-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton skeleton-card" />
        ))}
      </div>
      <style>{`
        .skeleton-page { max-width: 1280px; margin: 0 auto; padding: 24px 16px; }
        .skeleton-mb-lg { height: 22px; margin-bottom: 16px; }
        .skeleton-search { height: 52px; border-radius: 999px; margin-bottom: 24px; }
        .skeleton-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
        @media (max-width: 900px) {
          .skeleton-grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
          .skeleton-card { height: 230px; }
        }
      `}</style>
    </div>
  );
}
