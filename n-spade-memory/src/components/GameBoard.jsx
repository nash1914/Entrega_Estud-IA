import Card from './Card.jsx'

function GameBoard({ cards, flippedCards, matchedPairs, onCardClick }) {
  return (
    <div className="game-board" id="game-board" aria-label="Tablero de memoria">
      {cards.map((card, index) => {
        const isMatched = matchedPairs.includes(card.pairId)
        return (
          <Card
            key={card.id}
            card={card}
            position={index + 1}
            isFlipped={flippedCards.includes(card.id) || isMatched}
            isMatched={isMatched}
            onClick={() => onCardClick(card)}
          />
        )
      })}
    </div>
  )
}

export default GameBoard
