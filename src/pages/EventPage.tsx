import { useState, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import EventHeader from '@/components/event/EventHeader'
import CurrentSessionBanner from '@/components/event/CurrentSessionBanner'
import EventTimeline from '@/components/event/EventTimeline'
import EventShareButtons from '@/components/event/EventShareButtons'
import CheckInModal from '@/components/attendance/CheckInModal'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import EmptyState from '@/components/common/EmptyState'
import AttendanceCounter from '@/components/attendance/AttendanceCounter'
import { useEvent, useEventSessions } from '@/hooks/useEvent'
import { useCurrentSession } from '@/hooks/useCurrentSession'
import { mockOrganizations, mockSessions } from '@/data/mockData'
import type { Session } from '@/types/session.types'
import { syncEventStatuses } from '@/services/eventService'
import { useEffect } from 'react'

export default function EventPage() {
  const { id }                       = useParams<{ id: string }>()
  const [checkInSession, setCheckIn] = useState<Session | null>(null)
  const timelineRef                  = useRef<HTMLDivElement>(null)

  const { data: event,    isLoading: loadingEvent }    = useEvent(id)
  const { data: sessions, isLoading: loadingSessions } = useEventSessions(id)

  // Sync statuses on mount
  useEffect(() => { syncEventStatuses() }, [])

  const allSessions = sessions ?? mockSessions.filter(s => s.eventId === id)
  const { currentSession } = useCurrentSession(allSessions)

  const org = event ? mockOrganizations.find(o => o.id === event.organizationId) : undefined

  if (loadingEvent || loadingSessions) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <LoadingSpinner size="lg" label="جارٍ تحميل الفعالية..." />
        </div>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <EmptyState
            title="الفعالية غير موجودة"
            description="الرابط الذي تبحث عنه غير موجود أو انتهت صلاحيته"
            action={{ label: 'استكشاف الفعاليات', onClick: () => window.location.href = '/explore' }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Event Header */}
        <EventHeader event={event} org={org} />

        <div className="container-base py-6 max-w-4xl">
          {/* Back link */}
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm text-textSecondary hover:text-primary transition-colors mb-5"
          >
            <ArrowRight size={14} className="rtl-flip" />
            الفعاليات
          </Link>

          {/* Live attendance counter for current session */}
          {currentSession && (
            <div className="flex justify-end mb-3">
              <AttendanceCounter sessionId={currentSession.id} />
            </div>
          )}

          {/* Current session banner */}
          {currentSession && (
            <div className="mb-6">
              <CurrentSessionBanner
                session={currentSession}
                onCheckIn={() => setCheckIn(currentSession)}
                onScrollTo={() => timelineRef.current?.scrollIntoView({ behavior: 'smooth' })}
              />
            </div>
          )}

          {/* Share buttons */}
          <div className="mb-6 p-4 bg-surface rounded-card-lg border border-border">
            <EventShareButtons event={event} />
          </div>

          {/* Timeline */}
          <div ref={timelineRef}>
            <h2 className="text-xl font-bold text-textPrimary mb-5">
              جدول الفعالية
              {allSessions.length > 0 && (
                <span className="text-sm font-normal text-textSecondary mr-2">
                  ({allSessions.length} جلسة)
                </span>
              )}
            </h2>

            {allSessions.length === 0 ? (
              <EmptyState title="لا توجد جلسات مضافة حتى الآن" />
            ) : (
              <EventTimeline
                sessions={allSessions}
                eventColor={event.primaryColor}
                eventStartDate={event.startDate}
                currentSessionId={currentSession?.id}
                onCheckIn={setCheckIn}
              />
            )}
          </div>
        </div>

        {/* Footer attribution */}
        <div className="border-t border-border bg-surface py-4 mt-8">
          <div className="container-base text-center">
            <p className="text-xs text-textSecondary">
              مُقدَّمة رقمياً بواسطة{' '}
              <Link to="/" className="text-primary font-bold hover:underline">
                EventLive
              </Link>
              {' '}— منصة الفعاليات الحكومية والتعليمية
            </p>
          </div>
        </div>
      </main>

      {/* Check-in Modal */}
      <CheckInModal
        isOpen={!!checkInSession}
        onClose={() => setCheckIn(null)}
        session={checkInSession}
        event={event}
      />
    </div>
  )
}
