function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0')
  const remainder = (seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainder}`
}

function StatsBar({ moves, pairsFound, totalPairs, seconds }) {
  return (
    <div className="stats-bar" aria-label="Estadísticas de la partida">
      <div className="stat-item">
        <span className="stat-icon stat-icon-moves" aria-hidden="true">↗</span>
        <span className="stat-copy"><span className="stat-label">INTENTOS</span><strong>{moves}</strong></span>
      </div>
      <div className="stat-item stat-item-progress">
        <span className="stat-icon stat-icon-pairs" aria-hidden="true">✦</span>
        <span className="stat-copy"><span className="stat-label">PAREJAS</span><strong>{pairsFound}<span className="stat-total"> / {totalPairs}</span></strong></span>
      </div>
      <div className="stat-item">
        <span className="stat-icon stat-icon-time" aria-hidden="true">◷</span>
        <span className="stat-copy"><span className="stat-label">TIEMPO</span><strong>{formatTime(seconds)}</strong></span>
      </div>
    </div>
  )
}

export default StatsBar
