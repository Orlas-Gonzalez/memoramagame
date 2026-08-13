import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import GatePage from './pages/GatePage'
import MemoryPage from './pages/MemoryPage'
import PrizePage from './pages/PrizePage'

export default function App() {
  return (
    <div className="app">
      <div className="clouds" aria-hidden="true">
        <span className="cloud cloud--1" />
        <span className="cloud cloud--2" />
        <span className="cloud cloud--3" />
      </div>

      <main className="app__content">
        <Routes>
          <Route path="/" element={<GatePage />} />

          <Route element={<ProtectedRoute requires="game" />}>
            <Route path="/juego" element={<MemoryPage />} />
          </Route>

          <Route element={<ProtectedRoute requires="prize" />}>
            <Route path="/premio" element={<PrizePage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
