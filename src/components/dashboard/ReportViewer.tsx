import { useState } from 'react'
import { Download, Mail, TrendingUp, Users, Calendar, Award } from 'lucide-react'
import type { Event } from '@/types/event.types'
import type { Session } from '@/types/session.types'
import type { AttendanceStats } from '@/types/attendance.types'
import Button from '@/components/common/Button'
import StatsCard from './StatsCard'
import { AttendanceAreaChart, AttendanceBarChart } from './AttendanceChart'
import { buildReportSummary, generateReportPDF } from '@/services/reportService'
import { mockOrganizations } from '@/data/mockData'

interface ReportViewerProps {
  event:    Event
  sessions: Session[]
  stats:    AttendanceStats[]
}

export default function ReportViewer({ event, sessions, stats }: ReportViewerProps) {
  const [downloading, setDownloading] = useState(false)

  const org     = mockOrganizations.find(o => o.id === event.organizationId)
  const summary = buildReportSummary({
    event,
    sessions,
    stats,
    organizationName: org?.name ?? '',
    generatedAt: new Date().toISOString(),
  })

  async function handleDownloadPDF() {
    setDownloading(true)
    try {
      await generateReportPDF({
        event,
        sessions,
        stats,
        organizationName: org?.name ?? '',
        generatedAt: new Date().toISOString(),
      })
    } finally {
      setDownloading(false)
    }
  }

  // Region distribution as sorted entries
  const regionData = Object.entries(summary.regionDistribution)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)

  const totalRegionCount = regionData.reduce((s, [, c]) => s + c, 0)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h3 className="text-lg font-bold text-textPrimary">{event.title}</h3>
          <p className="text-sm text-textSecondary mt-0.5">{org?.name}</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            icon={<Mail size={14} />}
            onClick={() => alert('سيتم إرسال التقرير على بريدك الإلكتروني')}
          >
            إرسال بالبريد
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={<Download size={14} />}
            loading={downloading}
            onClick={handleDownloadPDF}
          >
            تنزيل PDF
          </Button>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="إجمالي الحضور"
          value={summary.totalAttendance}
          icon={<Users size={20} />}
          color="#1B4F72"
          trend={{ value: 12, label: 'عن الفعالية السابقة' }}
        />
        <StatsCard
          title="عدد الجلسات"
          value={summary.totalSessions}
          icon={<Calendar size={20} />}
          color="#2980B9"
        />
        <StatsCard
          title="متوسط الحضور/جلسة"
          value={summary.averagePerSession}
          icon={<TrendingUp size={20} />}
          color="#E67E22"
        />
        <StatsCard
          title="أعلى جلسة حضوراً"
          value={summary.topSessionCount}
          subtitle={summary.topSessionTitle}
          icon={<Award size={20} />}
          color="#27AE60"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendanceBarChart
          data={summary.sessionChartData}
          title="الحضور لكل جلسة"
          color={event.primaryColor}
        />
        <AttendanceAreaChart
          data={summary.monthlyChartData}
          title="الحضور خلال الأشهر الستة الماضية"
        />
      </div>

      {/* Region distribution */}
      {regionData.length > 0 && (
        <div className="bg-surface rounded-card-lg border border-border p-5">
          <h4 className="font-bold text-textPrimary mb-4 text-sm">التوزيع الجغرافي للحضور</h4>
          <div className="space-y-3">
            {regionData.map(([region, count]) => {
              const pct = Math.round((count / totalRegionCount) * 100)
              return (
                <div key={region} className="flex items-center gap-3">
                  <span className="w-24 text-sm text-textPrimary flex-shrink-0">{region}</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: event.primaryColor }}
                    />
                  </div>
                  <span className="w-10 text-xs text-textSecondary text-left flex-shrink-0">{pct}%</span>
                  <span className="text-sm font-semibold text-textPrimary w-8 text-left">{count}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
