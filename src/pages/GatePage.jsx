import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'
import { gateQuestion } from '../config'

function normalize(text) {
  return text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export default function GatePage() {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const { unlockGame, unlockedGame } = useProgress()
  const navigate = useNavigate()

  useEffect(() => {
    if (unlockedGame) navigate('/juego', { replace: true })
  }, [unlockedGame, navigate])

  function handleSubmit(event) {
    event.preventDefault()
    const isCorrect = gateQuestion.answers.some((answer) => normalize(answer) === normalize(value))

    if (isCorrect) {
      unlockGame()
      navigate('/juego', { replace: true })
      return
    }

    setError(true)
    setValue('')
  }

  return (
    <section className="panel gate">
      <h1 className="title title--wobble">¡Epaleeeeee Mija! 🫵✋</h1>
      <p className="subtitle">Para saber que te he preparado primero necestias contestar mi pregunta</p>

      <form className="gate__form" onSubmit={handleSubmit}>
        <label className="gate__label" htmlFor="answer">
          {gateQuestion.prompt}
        </label>
        <input
          id="answer"
          className={`input ${error ? 'input--error' : ''}`}
          value={value}
          onChange={(event) => {
            setValue(event.target.value)
            setError(false)
          }}
          placeholder="Escribe tu respuesta..."
          autoComplete="off"
        />
        <button className="btn" type="submit">
          ¡Entrar!
        </button>
      </form>

      <p className="hint">{gateQuestion.hint}</p>
      {error && <p className="error-bubble">¡Nop! Intenta otra vez 😜</p>}
    </section>
  )
}
