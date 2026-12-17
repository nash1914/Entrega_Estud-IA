function Card({ card, position, isFlipped, isMatched, onClick }) {
  const label = isMatched
    ? `Carta ${position}: ${card.name}, pareja encontrada`
    : isFlipped
      ? `Carta ${position}: ${card.name}`
      : `Carta ${position}: oculta`

  return (
    <button
      className={`memory-card${isFlipped ? ' is-flipped' : ''}${isMatched ? ' is-matched' : ''}`}
      type="button"
      aria-label={label}
      aria-pressed={isFlipped}
      disabled={isMatched}
      onClick={onClick}
    >
      <span className="card-inner">
        <span className="card-face card-back" aria-hidden="true">
          <span className="card-back-pattern">♠</span>
        </span>
        <span className="card-face card-front" aria-hidden={!isFlipped}>
          <span className="card-symbol" aria-hidden="true">{card.symbol}</span>
          <span className="card-name" aria-hidden="true">{card.name}</span>
        </span>
      </span>
    </button>
  )
}

export default Card
