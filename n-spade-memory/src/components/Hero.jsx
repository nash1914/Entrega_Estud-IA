function Hero({ onStart }) {
  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> Un clásico, con un giro</p>
        <h1>Tu memoria<br />tiene <span>buena mano.</span></h1>
        <p className="hero-description">
          Encuentra las nueve parejas escondidas. Cada carta guarda un símbolo;
          cada acierto te acerca a la victoria.
        </p>
        <div className="hero-actions">
          <button className="primary-button" type="button" onClick={onStart}>
            Empezar partida <span aria-hidden="true">↘</span>
          </button>
          <span className="hero-meta">18 cartas <span aria-hidden="true">·</span> 9 parejas</span>
        </div>
      </div>
      <aside className="how-to-card" aria-label="Cómo jugar">
        <div className="how-to-top">
          <span className="how-to-icon" aria-hidden="true">✳</span>
          <span className="how-to-label">CÓMO JUGAR</span>
        </div>
        <ol className="rules-list">
          <li><span>01</span><p>Voltea dos cartas por turno.</p></li>
          <li><span>02</span><p>Memoriza los símbolos y dónde están.</p></li>
          <li><span>03</span><p>Encuentra las 9 parejas con menos intentos.</p></li>
        </ol>
        <div className="decorative-cards" aria-hidden="true">
          <span className="mini-card mini-card-back">♠</span>
          <span className="mini-card mini-card-front">✦</span>
          <span className="mini-card mini-card-front mini-card-last">☾</span>
        </div>
      </aside>
    </section>
  )
}

export default Hero