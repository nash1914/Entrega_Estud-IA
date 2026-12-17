import { useEffect, useRef, useState } from 'react'
import cardsData from '../data/cardsData.js'
import { createShuffledDeck } from '../Utils/gameLogic.js'

export function useMemoryGame() {
  const [cards, setCards] = useState(createShuffledDeck)
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedPairs, setMatchedPairs] = useState([])
  const [moves, setMoves] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const [isLocked, setIsLocked] = useState(false)
  const mismatchTimeout = useRef(null)

  const isWon = matchedPairs.length === cardsData.length

  useEffect(() => {
    if (!hasStarted || isWon) return undefined

    const interval = window.setInterval(() => {
      setSeconds((currentSeconds) => currentSeconds + 1)
    }, 1000)

    return () => window.clearInterval(interval)
  }, [hasStarted, isWon])

  useEffect(() => () => {
    if (mismatchTimeout.current !== null) {
      window.clearTimeout(mismatchTimeout.current)
    }
  }, [])

  function handleCardClick(card) {
    if (
      isLocked
      || flippedCards.includes(card.id)
      || matchedPairs.includes(card.pairId)
    ) {
      return
    }

    if (!hasStarted) setHasStarted(true)

    if (flippedCards.length === 0) {
      setFlippedCards([card.id])
      return
    }

    const firstCard = cards.find((currentCard) => currentCard.id === flippedCards[0])
    if (!firstCard) return

    setFlippedCards([firstCard.id, card.id])
    setMoves((currentMoves) => currentMoves + 1)

    if (firstCard.pairId === card.pairId) {
      setMatchedPairs((pairs) => [...pairs, card.pairId])
      setFlippedCards([])
      return
    }

    setIsLocked(true)
    mismatchTimeout.current = window.setTimeout(() => {
      setFlippedCards([])
      setIsLocked(false)
      mismatchTimeout.current = null
    }, 850)
  }

  function resetGame() {
    if (mismatchTimeout.current !== null) {
      window.clearTimeout(mismatchTimeout.current)
      mismatchTimeout.current = null
    }
    setCards(createShuffledDeck())
    setFlippedCards([])
    setMatchedPairs([])
    setMoves(0)
    setSeconds(0)
    setHasStarted(false)
    setIsLocked(false)
  }

  return {
    cards,
    flippedCards,
    matchedPairs,
    moves,
    seconds,
    pairsFound: matchedPairs.length,
    totalPairs: cardsData.length,
    isWon,
    handleCardClick,
    resetGame,
  }
}
