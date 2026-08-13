import { useNavigate } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'

export default function PrizePage() {
  const { reset } = useProgress()
  const navigate = useNavigate()

  return (
    <section className="panel prize prize--minimal">
      <img
        className="prize__image prize__image--banner"
        src="/banner.png"
        alt="Banner de la invitación"
      />

      <button
        className="btn btn--ghost prize__button"
        type="button"
        onClick={() => {
          reset()
          navigate('/', { replace: true })
        }}
      >
        Jugar de nuevo
      </button>
    </section>
  )
}
