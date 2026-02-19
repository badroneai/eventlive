import { useState, useEffect } from 'react'
import type { Session } from '@/types/session.types'
import { findCurrentSession, findNextSession } from '@/utils/sessionUtils'
import { parseISO } from 'date-fns'

export function useCurrentSession(sessions: Session[]) {
  const [currentSession, setCurrentSession] = useState<Session | null>(null)
  const [nextSession,    setNextSession]    = useState<Session | null>(null)
  const [tick,           setTick]          = useState(0)

  // Update every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 30_000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    setCurrentSession(findCurrentSession(sessions))
    setNextSession(findNextSession(sessions))
  }, [sessions, tick])

  return { currentSession, nextSession }
}

export function useSessionCountdown(startTime: string) {
  const [label, setLabel]       = useState('')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function update() {
      const now   = Date.now()
      const start = parseISO(startTime).getTime()
      const diff  = start - now

      if (diff <= 0) {
        setLabel('جارية الآن')
        setProgress(100)
        return
      }

      const totalMs = diff
      const hours   = Math.floor(totalMs / 3_600_000)
      const mins    = Math.floor((totalMs % 3_600_000) / 60_000)
      const secs    = Math.floor((totalMs % 60_000) / 1_000)

      if (hours > 0) {
        setLabel(`${hours}:${String(mins).padStart(2, '0')} ساعة`)
      } else if (mins > 0) {
        setLabel(`${mins}:${String(secs).padStart(2, '0')} دقيقة`)
      } else {
        setLabel(`${secs} ثانية`)
      }

      // Progress: 0% when 24h away, 100% at start
      const maxMs = 24 * 3_600_000
      setProgress(Math.max(0, Math.min(100, ((maxMs - totalMs) / maxMs) * 100)))
    }

    update()
    const interval = setInterval(update, 1_000)
    return () => clearInterval(interval)
  }, [startTime])

  return { label, progress }
}
