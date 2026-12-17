function Header({ onGoToBoard, onRestart }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="N-Spade Memory, inicio">
        <span className="brand-mark" aria-hidden="true">♠</span>
        <span className="brand-name">n-spade<span>memory</span></span>
      </a>
      <nav className="header-actions" aria-label="Acciones del juego">
        <button className="text-button" type="button" onClick={onGoToBoard}>
          Ir al tablero <span aria-hidden="true">↓</span>
        </button>
        <button className="restart-button" type="button" onClick={onRestart}>
          <span aria-hidden="true">↻</span> Reiniciar
        </button>
      </nav>
    </header>
  )
}

export default Header