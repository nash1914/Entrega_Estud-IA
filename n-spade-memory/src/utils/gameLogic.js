import cardsData from '../data/cardsData.js'

export function shuffleArray(items, random = Math.random) {
  const shuffled = [...items]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]]
  }

  return shuffled
}

export function createShuffledDeck() {
  const pairedCards = cardsData.flatMap((card) => [
    { ...card, pairId: card.id, id: `${card.id}-one` },
    { ...card, pairId: card.id, id: `${card.id}-two` },
  ])

  return shuffleArray(pairedCards)
}