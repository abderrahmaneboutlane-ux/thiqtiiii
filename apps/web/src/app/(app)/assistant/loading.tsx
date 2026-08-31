export default function AssistantLoading() {
  return (
    <div className="skeleton-assistant" aria-busy="true" aria-label="Chargement de l'assistant">
      <div className="skeleton-assistant-card">
        <div className="skeleton skeleton-text w-60" />
        <div style={{ height: 12 }} />
        <div className="skeleton skeleton-text w-80" />
        <div className="skeleton skeleton-text w-40" />
        <div style={{ height: 24 }} />
        <div className="skeleton skeleton-message" />
        <div className="skeleton skeleton-message short" />
        <div style={{ height: 24 }} />
        <div className="skeleton skeleton-chips-row">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="skeleton skeleton-chip" />
          ))}
        </div>
      </div>
      <style>{`
        .skeleton-assistant {
          height: 100dvh;
          display: flex; flex-direction: column;
          padding: 16px; max-width: 720px; margin: 0 auto;
          background: #0a1633;
        }
        .skeleton-assistant-card {
          background: rgba(255,255,255,.06);
          border-radius: 24px; padding: 24px;
          border: 1px solid rgba(255,255,255,.08);
          margin-top: 16px;
        }
        .skeleton-message {
          height: 60px; border-radius: 18px; margin-bottom: 8px;
        }
        .skeleton-message.short { width: 70%; }
        .skeleton-chips-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
        .skeleton-chip { width: 90px; height: 36px; border-radius: 999px; }
      `}</style>
    </div>
  );
}
