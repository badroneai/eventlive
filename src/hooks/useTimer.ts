import { useState, useEffect, useRef } from 'react'

interface TimerOptions {
  initialSeconds: number
  onComplete?: () => void
  autoStart?: boolean
}

export function useTimer({ initialSeconds, onComplete, autoStart = false }: TimerOptions) {
  const [seconds, setSeconds]   = useState(initialSeconds)
  const [isRunning, setRunning] = useState(autoStart)
  const intervalRef             = useRef<number | null>(null)

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) clearInterval(intervalRef.current)
      return
    }

    intervalRef.current = window.setInterval(() => {
      setSeconds(s => {
        if (s <= 1) {
          clearInterval(intervalRef.current!)
          setRunning(false)
          onComplete?.()
          return 0
        }
        return s - 1
      })
    }, 1_000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning, onComplete])

  const start = () => setRunning(true)
  const stop  = () => setRunning(false)
  const reset = (newSeconds?: number) => {
    setRunning(false)
    setSeconds(newSeconds ?? initialSeconds)
  }

  const formatted = (() => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  })()

  return { seconds, formatted, isRunning, start, stop, reset }
}

// ─── Live Clock ───────────────────────────────────────────

export function useLiveClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1_000)
    return () => clearInterval(interval)
  }, [])

  return time
}
