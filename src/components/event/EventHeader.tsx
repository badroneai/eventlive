import { Calendar, MapPin, Clock, Users } from 'lucide-react'
import type { Event } from '@/types/event.types'
import type { Organization } from '@/types/organization.types'
import { EventStatusBadge } from '@/components/common/Badge'
import { formatDateRange, toHijriApprox } from '@/utils/dateUtils'

interface EventHeaderProps {
  event: Event
  org?:  Organization
}

export default function EventHeader({ event, org }: EventHeaderProps) {
  return (
    <div className="bg-surface border-b border-border">
      {/* Color accent bar */}
      <div className="h-1.5 w-full" style={{ background: event.primaryColor }} />

      <div className="container-base py-6 md:py-8">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Org logo */}
          {org?.logo ? (
            <img
              src={org.logo}
              alt={org.name}
              className="w-20 h-20 object-contain rounded-card-lg border border-border p-2 bg-white flex-shrink-0"
            />
          ) : (
            <div
              className="w-20 h-20 rounded-card-lg flex items-center justify-center text-white text-3xl font-bold flex-shrink-0"
              style={{ background: event.primaryColor }}
            >
              {event.title[0]}
            </div>
          )}

          <div className="flex-1">
            {/* Org name + status */}
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <span className="text-sm font-semibold text-textSecondary">
                {org?.name ?? 'جهة غير معروفة'}
              </span>
              <EventStatusBadge status={event.status} />
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-textPrimary leading-tight mb-3">
              {event.title}
            </h1>

            {/* Description */}
            {event.description && (
              <p className="text-textSecondary text-sm leading-relaxed mb-4 max-w-2xl">
                {event.description}
              </p>
            )}

            {/* Meta pills */}
            <div className="flex flex-wrap gap-3 text-sm text-textSecondary">
              <span className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full border border-border">
                <Calendar size={14} style={{ color: event.primaryColor }} />
                {formatDateRange(event.startDate, event.endDate)}
              </span>
              <span className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full border border-border">
                <Clock size={14} className="text-textSecondary/60" />
                <span className="text-xs">{toHijriApprox(event.startDate)}</span>
              </span>
              <span className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full border border-border">
                <MapPin size={14} style={{ color: event.primaryColor }} />
                {event.venueName}، {event.venueCity}
              </span>
              {event.totalAttendance > 0 && (
                <span className="flex items-center gap-1.5 bg-green-50 px-3 py-1.5 rounded-full border border-green-100 text-success font-semibold">
                  <Users size={14} />
                  {event.totalAttendance.toLocaleString('ar-SA')} مشارك
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
