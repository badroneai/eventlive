import { Link } from 'react-router-dom'
import { Calendar, MapPin, Users, Clock } from 'lucide-react'
import type { Event } from '@/types/event.types'
import { EventStatusBadge } from '@/components/common/Badge'
import { formatShortDate, toHijriApprox } from '@/utils/dateUtils'
import { mockOrganizations } from '@/data/mockData'

interface EventCardProps {
  event:   Event
  compact?: boolean
}

export default function EventCard({ event, compact = false }: EventCardProps) {
  const org = mockOrganizations.find(o => o.id === event.organizationId)

  return (
    <Link to={`/event/${event.id}`}>
      <div className={[
        'bg-surface rounded-card-lg border border-border',
        'hover:shadow-card-hover transition-all duration-200 overflow-hidden group',
      ].join(' ')}>
        {/* Color bar */}
        <div
          className="h-1.5 w-full"
          style={{ background: event.primaryColor }}
        />

        <div className={compact ? 'p-4' : 'p-5'}>
          {/* Header row */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 min-w-0">
              {org?.logo ? (
                <img
                  src={org.logo}
                  alt={org.name}
                  className="w-9 h-9 object-contain flex-shrink-0"
                />
              ) : (
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: event.primaryColor }}
                >
                  {event.title[0]}
                </div>
              )}
              <span className="text-sm text-textSecondary truncate">
                {org?.name ?? 'جهة غير معروفة'}
              </span>
            </div>
            <EventStatusBadge status={event.status} />
          </div>

          {/* Title */}
          <h3 className={[
            'font-bold text-textPrimary group-hover:text-primary transition-colors leading-snug mb-3',
            compact ? 'text-sm line-clamp-2' : 'text-base line-clamp-2',
          ].join(' ')}>
            {event.title}
          </h3>

          {/* Meta */}
          <div className="space-y-1.5 text-sm text-textSecondary">
            <div className="flex items-center gap-2">
              <Calendar size={13} className="flex-shrink-0 text-primary/60" />
              <span>{formatShortDate(event.startDate)}</span>
              <span className="text-xs opacity-60">{toHijriApprox(event.startDate)}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={13} className="flex-shrink-0 text-primary/60" />
              <span className="truncate">{event.venueName}، {event.venueCity}</span>
            </div>
          </div>

          {/* Footer stats */}
          {!compact && (
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
              <div className="flex items-center gap-1.5 text-sm text-textSecondary">
                <Clock size={13} />
                <span>{event.totalSessions} جلسة</span>
              </div>
              {event.totalAttendance > 0 && (
                <div className="flex items-center gap-1.5 text-sm text-success font-semibold">
                  <Users size={13} />
                  <span>{event.totalAttendance.toLocaleString('ar-SA')} مشارك</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
