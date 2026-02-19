import { MapPin, User, Users } from 'lucide-react'
import type { Session } from '@/types/session.types'
import { formatTimeAr, getDurationLabel } from '@/utils/dateUtils'
import { isBreakSession } from '@/utils/sessionUtils'
import Badge from '@/components/common/Badge'
import Button from '@/components/common/Button'

interface SessionCardProps {
  session:       Session
  isCurrent?:    boolean
  eventColor?:   string
  onCheckIn?:    (session: Session) => void
  hideCheckIn?:  boolean
}

export default function SessionCard({
  session,
  isCurrent   = false,
  eventColor  = '#1B4F72',
  onCheckIn,
  hideCheckIn = false,
}: SessionCardProps) {
  const isBreak = isBreakSession(session)

  if (isBreak) {
    return (
      <div className="flex items-center gap-4 px-4 py-2 my-1">
        <div className="text-xs text-textSecondary font-medium w-20 flex-shrink-0 text-center">
          {formatTimeAr(session.startTime)}
        </div>
        <div className="h-px flex-1 border-dashed border-border border" />
        <span className="text-xs text-textSecondary bg-gray-50 px-3 py-1 rounded-full border border-border">
          {session.title}
        </span>
        <div className="h-px flex-1 border-dashed border-border border" />
      </div>
    )
  }

  const statusVariant = session.status === 'live' ? 'live' : session.status === 'ended' ? 'ended' : 'upcoming'

  return (
    <div
      className={[
        'rounded-card-lg border transition-all duration-200 overflow-hidden',
        isCurrent
          ? 'border-accent/40 shadow-card-hover bg-orange-50/30'
          : 'border-border bg-surface hover:shadow-card',
      ].join(' ')}
    >
      {/* Current session accent bar */}
      {isCurrent && (
        <div className="h-1 w-full bg-accent" />
      )}

      <div className="p-4 md:p-5">
        <div className="flex items-start gap-4">
          {/* Time column */}
          <div className="flex-shrink-0 text-center w-16">
            <div className="text-sm font-bold text-textPrimary">
              {formatTimeAr(session.startTime)}
            </div>
            <div className="text-xs text-textSecondary mt-0.5">
              {formatTimeAr(session.endTime)}
            </div>
            <div className="text-xs text-textSecondary/60 mt-1">
              {getDurationLabel(session.startTime, session.endTime)}
            </div>
          </div>

          {/* Divider */}
          <div
            className="w-0.5 self-stretch rounded-full mt-1 flex-shrink-0"
            style={{ background: isCurrent ? '#E67E22' : eventColor, opacity: 0.4 }}
          />

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2 flex-wrap">
              <h4 className={[
                'font-bold leading-snug',
                isCurrent ? 'text-accent' : 'text-textPrimary',
                'text-sm md:text-base',
              ].join(' ')}>
                {session.title}
              </h4>
              <Badge variant={statusVariant} dot={session.status === 'live'} size="sm">
                {session.status === 'live' ? 'جارية الآن' : session.status === 'ended' ? 'انتهت' : 'قادمة'}
              </Badge>
            </div>

            {session.description && (
              <p className="text-sm text-textSecondary mb-3 line-clamp-2 leading-relaxed">
                {session.description}
              </p>
            )}

            <div className="flex items-center gap-4 text-xs text-textSecondary flex-wrap">
              {session.speakerName && session.speakerName !== '——' && (
                <span className="flex items-center gap-1.5">
                  <User size={12} className="flex-shrink-0" />
                  <span className="font-medium text-textPrimary">{session.speakerName}</span>
                  {session.speakerTitle && (
                    <span className="opacity-70">— {session.speakerTitle}</span>
                  )}
                </span>
              )}
              {session.hall && (
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} className="flex-shrink-0" />
                  {session.hall}
                </span>
              )}
              {session.attendanceCount > 0 && (
                <span className="flex items-center gap-1.5 text-success font-semibold">
                  <Users size={12} />
                  {session.attendanceCount.toLocaleString('ar-SA')} حاضر
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Check-in button */}
        {!hideCheckIn && session.status !== 'ended' && !isBreak && (
          <div className="mt-4 flex justify-end">
            <Button
              variant={isCurrent ? 'accent' : 'secondary'}
              size="sm"
              onClick={() => onCheckIn?.(session)}
              icon={<Users size={14} />}
            >
              سجّل حضوري
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
