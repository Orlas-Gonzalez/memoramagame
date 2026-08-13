import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'
import { cardEmojis } from '../config'

function buildDeck() {
  return [...cardEmojis, ...cardEmojis]
    .map((emoji, index) => ({ id: index, emoji, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ id, emoji }) => ({ id, emoji }))
}

export default function MemoryPage() {
  const [deck, setDeck] = useState(buildDeck)
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [locked, setLocked] = useState(false)
  const { unlockPrize, reset } = useProgress()
  const navigate = useNavigate()

  const restart = useCallback(() => {
    setDeck(buildDeck())
    setFlipped([])
    setMatched([])
    setMoves(0)
    setLocked(false)
  }, [])

  useEffect(() => {
    if (flipped.length !== 2) return

    setLocked(true)
    const [first, second] = flipped
    const isPair = deck[first].emoji === deck[second].emoji

    const timeout = setTimeout(
      () => {
        if (isPair) setMatched((prev) => [...prev, first, second])
        setFlipped([])
        setLocked(false)
      },
      isPair ? 400 : 800,
    )

    return () => clearTimeout(timeout)
  }, [flipped, deck])

  useEffect(() => {
    if (matched.length > 0 && matched.length === deck.length) {
      const timeout = setTimeout(() => {
        unlockPrize()
        navigate('/premio', { replace: true })
      }, 700)
      return () => clearTimeout(timeout)
    }
  }, [matched, deck.length, unlockPrize, navigate])

  function handleFlip(index) {
    if (locked) return
    if (flipped.includes(index) || matched.includes(index)) return
    setFlipped((prev) => {
      const next = [...prev, index]
      if (next.length === 2) setMoves((m) => m + 1)
      return next
    })
  }

  function handleLogout() {
    reset()
    navigate('/', { replace: true })
  }

  return (
    <section className="panel">
      <h1 className="title title--wobble">Sapsito Memorama 👀</h1>
      <p className="subtitle">
        Encuentra todas las parejas para descubrir el premio · Movimientos: <strong>{moves}</strong>
      </p>

      <div className="board">
        {deck.map((card, index) => {
          const isRevealed = flipped.includes(index) || matched.includes(index)
          return (
            <button
              key={card.id}
              type="button"
              className={`card ${isRevealed ? 'card--revealed' : ''} ${
                matched.includes(index) ? 'card--matched' : ''
              }`}
              onClick={() => handleFlip(index)}
              aria-label={isRevealed ? `Carta ${card.emoji}` : 'Carta oculta'}
            >
              <span className="card__inner">
                <span className="card__face card__face--back">?</span>
                <span className="card__face card__face--front">{card.emoji}</span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="game-actions">
        <button className="btn btn--ghost" type="button" onClick={restart}>
          Reiniciar 🔄
        </button>
        <button className="btn btn--exit" type="button" onClick={handleLogout}>
          Salir 🚪
        </button>
      </div>
    </section>
  )
}
