import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Eye, Trash2, Edit3, ExternalLink } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'
import Button from '@/components/common/Button'
import { EventStatusBadge } from '@/components/common/Badge'
import EmptyState from '@/components/common/EmptyState'
import { mockEvents } from '@/data/mockData'
import { formatShortDate } from '@/utils/dateUtils'
import { useDeleteEvent } from '@/hooks/useEvent'
import type { Event } from '@/types/event.types'

const ORG_ID = 'org-qassim-univ'

export default function MyEvents() {
  const [filter, setFilter] = useState<'all' | 'live' | 'published' | 'ended' | 'draft'>('all')
  const { mutate: deleteEvent } = useDeleteEvent()

  const allEvents   = mockEvents.filter(e => e.organizationId === ORG_ID)
  const filtered    = filter === 'all' ? allEvents : allEvents.filter(e => e.status === filter)

  function handleDelete(event: Event) {
    if (!confirm(`هل تريد حذف "${event.title}"؟ لا يمكن التراجع.`)) return
    deleteEvent(event.id)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="فعالياتي"
        subtitle={`${allEvents.length} فعالية إجمالاً`}
        action={
          <Link to="/dashboard/new-event">
            <Button variant="primary" size="sm" icon={<Plus size={15} />}>
              فعالية جديدة
            </Button>
          </Link>
        }
      />

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {([
          ['all',       'الكل'],
          ['live',      'جارية الآن 🔴'],
          ['published', 'قادمة'],
          ['ended',     'منتهية'],
          ['draft',     'مسودات'],
        ] as const).map(([val, label]) => (
          <button
            key={val}
            onClick={() => setFilter(val)}
            className={[
              'px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap flex-shrink-0',
              filter === val
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-textSecondary hover:bg-gray-200',
            ].join(' ')}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="لا توجد فعاليات"
          description={filter === 'all' ? 'ابدأ بإنشاء فعاليتك الأولى' : 'لا توجد فعاليات بهذه الحالة'}
          action={filter === 'all'
            ? { label: 'إنشاء فعالية', onClick: () => window.location.href = '/dashboard/new-event' }
            : undefined
          }
        />
      ) : (
        <div className="bg-surface rounded-card-lg border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-gray-50">
                  {['الفعالية', 'الحالة', 'التاريخ', 'الجلسات', 'الحضور', 'إجراءات'].map(h => (
                    <th key={h} className="text-right text-xs font-bold text-textSecondary px-4 py-3 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(event => (
                  <tr key={event.id} className="border-b border-border last:border-0 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-2 h-10 rounded-full flex-shrink-0"
                          style={{ background: event.primaryColor }}
                        />
                        <div>
                          <p className="font-semibold text-textPrimary text-sm line-clamp-1">{event.title}</p>
                          <p className="text-xs text-textSecondary mt-0.5">{event.venueName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <EventStatusBadge status={event.status} />
                    </td>
                    <td className="px-4 py-4 text-sm text-textSecondary whitespace-nowrap">
                      {formatShortDate(event.startDate)}
                    </td>
                    <td className="px-4 py-4 text-sm text-textPrimary font-semibold text-center">
                      {event.totalSessions}
                    </td>
                    <td className="px-4 py-4 text-sm font-semibold text-center">
                      <span className={event.totalAttendance > 0 ? 'text-success' : 'text-textSecondary'}>
                        {event.totalAttendance.toLocaleString('ar-SA')}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5">
                        <a href={`/event/${event.id}`} target="_blank" rel="noreferrer">
                          <button className="p-1.5 rounded-card text-textSecondary hover:text-primary hover:bg-gray-100 transition-colors" title="عرض الصفحة">
                            <ExternalLink size={14} />
                          </button>
                        </a>
                        <Link to={`/dashboard/new-event?edit=${event.id}`}>
                          <button className="p-1.5 rounded-card text-textSecondary hover:text-primary hover:bg-gray-100 transition-colors" title="تعديل">
                            <Edit3 size={14} />
                          </button>
                        </Link>
                        <Link to={`/dashboard/reports?event=${event.id}`}>
                          <button className="p-1.5 rounded-card text-textSecondary hover:text-primary hover:bg-gray-100 transition-colors" title="التقارير">
                            <Eye size={14} />
                          </button>
                        </Link>
                        <button
                          className="p-1.5 rounded-card text-textSecondary hover:text-red-500 hover:bg-red-50 transition-colors"
                          title="حذف"
                          onClick={() => handleDelete(event)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
