import type { Session, SessionsByDay } from '@/types/session.types'
import { parseISO } from 'date-fns'

// Group sessions by day
export function groupSessionsByDay(sessions: Session[]): SessionsByDay {
  return sessions.reduce((acc, session) => {
    const day = session.day
    if (!acc[day]) acc[day] = []
    acc[day].push(session)
    return acc
  }, {} as SessionsByDay)
}

// Sort sessions by order within each day
export function sortSessions(sessions: Session[]): Session[] {
  return [...sessions].sort((a, b) => {
    if (a.day !== b.day) return a.day - b.day
    return a.order - b.order
  })
}

// Find the currently active session
export function findCurrentSession(sessions: Session[]): Session | null {
  const now = new Date()
  return sessions.find(s => {
    const start = parseISO(s.startTime)
    const end   = parseISO(s.endTime)
    return now >= start && now <= end
  }) ?? null
}

// Find the next upcoming session
export function findNextSession(sessions: Session[]): Session | null {
  const now = new Date()
  return (
    [...sessions]
      .filter(s => parseISO(s.startTime) > now)
      .sort((a, b) => parseISO(a.startTime).getTime() - parseISO(b.startTime).getTime())[0] ?? null
  )
}

// Get total days count
export function getTotalDays(sessions: Session[]): number {
  if (!sessions.length) return 1
  return Math.max(...sessions.map(s => s.day))
}

// Validate no time overlap for a day
export function validateNoOverlap(sessions: Session[], day: number): string[] {
  const daySessions = sessions
    .filter(s => s.day === day)
    .sort((a, b) => parseISO(a.startTime).getTime() - parseISO(b.startTime).getTime())

  const errors: string[] = []
  for (let i = 1; i < daySessions.length; i++) {
    const prev = daySessions[i - 1]
    const curr = daySessions[i]
    if (parseISO(curr.startTime) < parseISO(prev.endTime)) {
      errors.push(`تعارض: "${curr.title}" يبدأ قبل نهاية "${prev.title}"`)
    }
  }
  return errors
}

// Build monthly data (for charts)
export function buildMonthlyData(baseDate: string) {
  const base = new Date(baseDate)
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(base)
    d.setMonth(d.getMonth() - (5 - i))
    return {
      month: d.toLocaleDateString('ar-SA', { month: 'short' }),
      count: Math.floor(Math.random() * 200) + 30,
    }
  })
}

// Check if break/prayer session
export function isBreakSession(session: Session): boolean {
  const breakKeywords = ['استراحة', 'صلاة', 'غداء', 'فطور', 'عشاء', 'قهوة', 'مقهى', '——']
  return breakKeywords.some(kw => session.title.includes(kw) || session.speakerName.includes(kw))
}
