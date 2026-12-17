function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0')
  const remainder = (seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainder}`
}

function WinModal({ isOpen, moves, seconds, onPlayAgain }) {
  if (!isOpen) return null

  return (
    <div className="modal-backdrop">
      <section
        className="win-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="win-title"
      >
        <div className="win-confetti" aria-hidden="true">✦　♠　✳</div>
        <div className="win-badge" aria-hidden="true">♠</div>
        <p className="eyebrow">¡Partida completada!</p>
        <h2 id="win-title">¡Qué buena memoria!</h2>
        <p className="win-message">Encontraste todas las parejas. ¿Te animas a superar tu marca?</p>
        <div className="win-stats">
          <div><span>TIEMPO</span><strong>{formatTime(seconds)}</strong></div>
          <div><span>INTENTOS</span><strong>{moves}</strong></div>
        </div>
        <button className="primary-button win-button" type="button" onClick={onPlayAgain}>
          Jugar de nuevo <span aria-hidden="true">↻</span>
        </button>
      </section>
    </div>
  )
}

export default WinModal
