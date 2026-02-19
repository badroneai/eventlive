import { useState } from 'react'
import type { Session } from '@/types/session.types'
import SessionCard from './SessionCard'
import { groupSessionsByDay, getTotalDays, sortSessions } from '@/utils/sessionUtils'
import { getDayLabel } from '@/utils/dateUtils'

interface EventTimelineProps {
  sessions:      Session[]
  eventColor?:   string
  eventStartDate: string
  currentSessionId?: string
  onCheckIn?:    (session: Session) => void
  hideCheckIn?:  boolean
}

export default function EventTimeline({
  sessions,
  eventColor    = '#1B4F72',
  eventStartDate,
  currentSessionId,
  onCheckIn,
  hideCheckIn = false,
}: EventTimelineProps) {
  const sorted      = sortSessions(sessions)
  const grouped     = groupSessionsByDay(sorted)
  const totalDays   = getTotalDays(sessions)
  const [activeDay, setActiveDay] = useState(1)

  const dayNumbers = Array.from({ length: totalDays }, (_, i) => i + 1)
  const daySessions = grouped[activeDay] ?? []

  return (
    <div>
      {/* Day tabs */}
      {totalDays > 1 && (
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {dayNumbers.map(day => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={[
                'flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all',
                activeDay === day
                  ? 'text-white shadow-sm'
                  : 'bg-gray-100 text-textSecondary hover:bg-gray-200',
              ].join(' ')}
              style={activeDay === day ? { background: eventColor } : {}}
            >
              {getDayLabel(day, eventStartDate)}
            </button>
          ))}
        </div>
      )}

      {/* Sessions */}
      <div className="space-y-3">
        {daySessions.length === 0 ? (
          <div className="text-center py-8 text-textSecondary text-sm">
            لا توجد جلسات لهذا اليوم
          </div>
        ) : (
          daySessions.map(session => (
            <SessionCard
              key={session.id}
              session={session}
              isCurrent={session.id === currentSessionId}
              eventColor={eventColor}
              onCheckIn={onCheckIn}
              hideCheckIn={hideCheckIn}
            />
          ))
        )}
      </div>
    </div>
  )
}
