import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'

export default function ProtectedRoute({ requires }) {
  const progress = useProgress()
  const location = useLocation()

  if (requires === 'game' && !progress.unlockedGame) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />
  }

  if (requires === 'prize' && !progress.unlockedPrize) {
    const fallback = progress.unlockedGame ? '/juego' : '/'
    return <Navigate to={fallback} replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
