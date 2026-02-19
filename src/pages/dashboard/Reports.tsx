import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'
import ReportViewer from '@/components/dashboard/ReportViewer'
import EmptyState from '@/components/common/EmptyState'
import { mockEvents, mockSessions, mockAttendance } from '@/data/mockData'

const ORG_ID = 'org-qassim-univ'

export default function Reports() {
  const orgEvents = mockEvents.filter(e => e.organizationId === ORG_ID && e.status !== 'draft')

  const [selectedId, setSelectedId] = useState<string>(
    orgEvents.find(e => e.status === 'ended' || e.status === 'live')?.id ?? orgEvents[0]?.id ?? ''
  )

  const selectedEvent  = orgEvents.find(e => e.id === selectedId)
  const eventSessions  = mockSessions.filter(s => s.eventId === selectedId)

  const stats = eventSessions.map(session => {
    const recs = mockAttendance.filter(a => a.sessionId === session.id)
    const byRegion: Record<string, number> = {}
    const byOrg:    Record<string, number> = {}
    recs.forEach(r => {
      const reg = r.region ?? 'غير محدد'
      byRegion[reg] = (byRegion[reg] ?? 0) + 1
      byOrg[r.attendeeOrg ?? 'غير محدد'] = (byOrg[r.attendeeOrg ?? 'غير محدد'] ?? 0) + 1
    })
    return {
      sessionId: session.id,
      totalCount: recs.length,
      byRegion,
      byOrganization: byOrg,
      timeline: [],
    }
  })

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="تقارير الفعاليات"
        subtitle="تحليلات تفصيلية لحضور فعالياتك"
      />

      {/* Event selector */}
      <div className="bg-surface rounded-card-lg border border-border p-4">
        <label className="form-label mb-2">اختر الفعالية</label>
        <div className="relative max-w-md">
          <select
            value={selectedId}
            onChange={e => setSelectedId(e.target.value)}
            className="form-input appearance-none pl-8"
          >
            {orgEvents.map(e => (
              <option key={e.id} value={e.id}>
                {e.title} — {e.status === 'ended' ? 'منتهية' : e.status === 'live' ? 'جارية' : 'قادمة'}
              </option>
            ))}
          </select>
          <ChevronDown size={16} className="absolute top-1/2 -translate-y-1/2 left-3 text-textSecondary pointer-events-none" />
        </div>
      </div>

      {/* Report */}
      {selectedEvent ? (
        <ReportViewer
          event={selectedEvent}
          sessions={eventSessions}
          stats={stats}
        />
      ) : (
        <EmptyState
          title="لا توجد فعاليات منشورة"
          description="انشر فعالية أولاً لعرض تقاريرها"
          action={{ label: 'إنشاء فعالية', onClick: () => window.location.href = '/dashboard/new-event' }}
        />
      )}
    </div>
  )
}
