import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const STORAGE_KEY = 'memorama-progress'

const ProgressContext = createContext(null)

function readStoredProgress() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return { unlockedGame: false, unlockedPrize: false }
    const parsed = JSON.parse(raw)
    return {
      unlockedGame: Boolean(parsed.unlockedGame),
      unlockedPrize: Boolean(parsed.unlockedPrize),
    }
  } catch {
    return { unlockedGame: false, unlockedPrize: false }
  }
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(readStoredProgress)

  const persist = useCallback((next) => {
    setProgress(next)
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // sessionStorage no disponible: el progreso vive solo en memoria
    }
  }, [])

  const value = useMemo(
    () => ({
      ...progress,
      unlockGame: () => persist({ unlockedGame: true, unlockedPrize: false }),
      unlockPrize: () => persist({ unlockedGame: true, unlockedPrize: true }),
      reset: () => persist({ unlockedGame: false, unlockedPrize: false }),
    }),
    [progress, persist],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) {
    throw new Error('useProgress debe usarse dentro de <ProgressProvider>')
  }
  return context
}
