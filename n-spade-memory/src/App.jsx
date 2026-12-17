import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import StatsBar from './components/StatsBar.jsx'
import GameBoard from './components/GameBoard.jsx'
import WinModal from './components/WinModal.jsx'
import { useMemoryGame } from './hooks/useMemoryGame.js'

function App() {
  const game = useMemoryGame()

  const goToBoard = () => {
    document.getElementById('game-board')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <Header onGoToBoard={goToBoard} onRestart={game.resetGame} />
      <main>
        <Hero onStart={goToBoard} />
        <section className="game-section" id="game">
          <div className="game-heading">
            <div>
              <p className="eyebrow">Tu partida</p>
              <h2>Encuentra las parejas</h2>
            </div>
            <p className="game-hint">Toca dos cartas para revelar sus símbolos.</p>
          </div>
          <StatsBar
            moves={game.moves}
            pairsFound={game.pairsFound}
            totalPairs={game.totalPairs}
            seconds={game.seconds}
          />
          <GameBoard
            cards={game.cards}
            flippedCards={game.flippedCards}
            matchedPairs={game.matchedPairs}
            onCardClick={game.handleCardClick}
          />
          <p className="board-footnote">
            <span className="sparkle" aria-hidden="true">✦</span>
            Un poco de memoria, un toque de suerte.
          </p>
        </section>
      </main>
      <footer className="site-footer">
        <span>N-SPADE MEMORY</span>
        <span>Hecho para despejar la mente.</span>
      </footer>
      <WinModal
        isOpen={game.isWon}
        moves={game.moves}
        seconds={game.seconds}
        onPlayAgain={game.resetGame}
      />
    </div>
  )
}

export default App
