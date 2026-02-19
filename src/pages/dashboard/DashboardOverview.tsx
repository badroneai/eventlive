import { CalendarDays, Users, TrendingUp, Award } from 'lucide-react'
import { Link } from 'react-router-dom'
import StatsCard from '@/components/dashboard/StatsCard'
import EventCard from '@/components/event/EventCard'
import { AttendanceAreaChart } from '@/components/dashboard/AttendanceChart'
import PageHeader from '@/components/common/PageHeader'
import Button from '@/components/common/Button'
import { mockEvents, mockOrganizations } from '@/data/mockData'
import { formatShortDate } from '@/utils/dateUtils'

// Mock monthly data
function buildMonthlyAttendanceData() {
  const months = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date()
    d.setMonth(d.getMonth() - i)
    months.push({
      month: d.toLocaleDateString('ar-SA', { month: 'short' }),
      count: Math.floor(Math.random() * 300) + 50,
    })
  }
  return months
}

const ORG_ID = 'org-qassim-univ'

export default function DashboardOverview() {
  const org      = mockOrganizations.find(o => o.id === ORG_ID)
  const events   = mockEvents.filter(e => e.organizationId === ORG_ID)
  const recent   = events.slice(0, 3)
  const monthly  = buildMonthlyAttendanceData()

  const totalAttendance = events.reduce((s, e) => s + e.totalAttendance, 0)
  const avgAttendance   = events.length ? Math.round(totalAttendance / events.length) : 0

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="الملخص الرئيسي"
        subtitle={`مرحباً بك في EventLive — ${org?.name ?? ''}`}
        action={
          <Link to="/dashboard/new-event">
            <Button variant="primary" size="sm" icon={<CalendarDays size={15} />}>
              فعالية جديدة
            </Button>
          </Link>
        }
      />

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="إجمالي الفعاليات"
          value={org?.totalEvents ?? events.length}
          icon={<CalendarDays size={20} />}
          color="#1B4F72"
          trend={{ value: 18, label: 'عن العام الماضي' }}
        />
        <StatsCard
          title="إجمالي الحضور"
          value={totalAttendance}
          icon={<Users size={20} />}
          color="#2980B9"
          trend={{ value: 24, label: 'عن العام الماضي' }}
        />
        <StatsCard
          title="متوسط حضور الفعالية"
          value={avgAttendance}
          icon={<TrendingUp size={20} />}
          color="#E67E22"
        />
        <StatsCard
          title="الخطة الحالية"
          value={org?.plan === 'institutional' ? 'مؤسسي' : 'مجاني'}
          subtitle={org?.planExpiresAt ? `تنتهي ${formatShortDate(org.planExpiresAt)}` : undefined}
          icon={<Award size={20} />}
          color="#27AE60"
        />
      </div>

      {/* Chart + Recent events */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AttendanceAreaChart
            data={monthly}
            title="الحضور خلال الأشهر الستة الماضية"
          />
        </div>

        {/* Quick stats */}
        <div className="bg-surface rounded-card-lg border border-border p-5">
          <h4 className="font-bold text-textPrimary mb-4 text-sm">الحالة الراهنة</h4>
          <div className="space-y-3">
            {[
              { label: 'فعاليات جارية',  value: events.filter(e => e.status === 'live').length,      color: '#E74C3C' },
              { label: 'فعاليات قادمة',  value: events.filter(e => e.status === 'published').length, color: '#2980B9' },
              { label: 'فعاليات منتهية', value: events.filter(e => e.status === 'ended').length,     color: '#6C757D' },
              { label: 'مسودات',          value: events.filter(e => e.status === 'draft').length,     color: '#E67E22' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-textSecondary">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                  {item.label}
                </div>
                <span className="font-bold text-textPrimary text-sm">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-border">
            <Link to="/dashboard/events">
              <Button variant="secondary" size="sm" fullWidth>
                عرض كل الفعاليات
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent events */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-textPrimary">آخر الفعاليات</h3>
          <Link to="/dashboard/events" className="text-sm text-primary hover:underline">
            عرض الكل
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recent.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  )
}
