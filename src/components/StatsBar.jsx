export function StatsBar({ stats }) {
  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-icon">🐷</span>
        <span className="stat-number">{stats.totalSellers}</span>
        <span className="stat-label">Camioncini</span>
      </div>
      <div className="stat-item">
        <span className="stat-icon">⭐</span>
        <span className="stat-number">{stats.averageRating}</span>
        <span className="stat-label">Media Recensioni</span>
      </div>
      <div className="stat-item">
        <span className="stat-icon">💬</span>
        <span className="stat-number">{stats.totalReviews}</span>
        <span className="stat-label">Recensioni</span>
      </div>
      <div className="stat-item">
        <span className="stat-icon">📍</span>
        <span className="stat-number">{stats.totalProvinces}</span>
        <span className="stat-label">Province</span>
      </div>
      <div className="stat-item">
        <span className="stat-icon">📋</span>
        <span className="stat-number">{stats.activeTenders}</span>
        <span className="stat-label">Bandi Aperti</span>
      </div>
    </div>
  )
}
