export function Header({ db, selectedDiseaseId }) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="header-icon">{db[selectedDiseaseId]?.icon || "🏥"}</div>
        <div>
          <h1 className="header-title">看護関連図・看護過程 学習支援アプリ</h1>
          <div className="header-sub">香川大学医学部看護学科 ｜ NANDA-I準拠アセスメント学習ツール</div>
        </div>
      </div>
      <div className="header-badge">Ver 12.0.1 (Modernized)</div>
    </header>
  );
}
