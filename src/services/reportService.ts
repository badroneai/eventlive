import jsPDF from 'jspdf'
import type { Event } from '@/types/event.types'
import type { Session } from '@/types/session.types'
import type { AttendanceStats } from '@/types/attendance.types'

export interface ReportData {
  event: Event
  sessions: Session[]
  stats: AttendanceStats[]
  organizationName: string
  generatedAt: string
}

// ─── Build summary report object ─────────────────────────

export function buildReportSummary(data: ReportData) {
  const totalAttendance  = data.stats.reduce((sum, s) => sum + s.totalCount, 0)
  const topSession       = [...data.stats].sort((a, b) => b.totalCount - a.totalCount)[0]
  const sessionWithTitle = topSession
    ? data.sessions.find(s => s.id === topSession.sessionId)
    : null

  // Unique attendees across sessions
  const allRegions: Record<string, number> = {}
  data.stats.forEach(s => {
    Object.entries(s.byRegion).forEach(([region, count]) => {
      allRegions[region] = (allRegions[region] ?? 0) + count
    })
  })

  // Chart data for bar chart
  const chartData = data.sessions.map(session => {
    const stat = data.stats.find(s => s.sessionId === session.id)
    return {
      name:       session.title.substring(0, 20),
      fullName:   session.title,
      attendance: stat?.totalCount ?? 0,
      day:        session.day,
    }
  })

  // Monthly chart (mock for 6 months before event)
  const monthlyData = buildMonthlyChart(data.event.startDate)

  return {
    totalAttendance,
    totalSessions:         data.sessions.length,
    averagePerSession:     data.sessions.length ? Math.round(totalAttendance / data.sessions.length) : 0,
    topSessionTitle:       sessionWithTitle?.title ?? '—',
    topSessionCount:       topSession?.totalCount ?? 0,
    regionDistribution:    allRegions,
    sessionChartData:      chartData,
    monthlyChartData:      monthlyData,
  }
}

function buildMonthlyChart(eventDate: string) {
  const base = new Date(eventDate)
  const months = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date(base)
    d.setMonth(d.getMonth() - i)
    months.push({
      month: d.toLocaleDateString('ar-SA', { month: 'short', year: '2-digit' }),
      count: Math.floor(Math.random() * 200) + 30,
    })
  }
  return months
}

// ─── PDF Generation ──────────────────────────────────────

export async function generateReportPDF(data: ReportData): Promise<void> {
  const summary = buildReportSummary(data)
  const pdf     = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' })

  // Header background
  pdf.setFillColor(27, 79, 114)
  pdf.rect(0, 0, 210, 40, 'F')

  pdf.setTextColor(255, 255, 255)
  pdf.setFontSize(18)
  pdf.text('EventLive', 105, 16, { align: 'center' })
  pdf.setFontSize(12)
  pdf.text(`تقرير فعالية: ${data.event.title}`, 105, 26, { align: 'center' })
  pdf.setFontSize(9)
  pdf.text(`صدر بتاريخ: ${new Date().toLocaleDateString('ar-SA')}`, 105, 34, { align: 'center' })

  // Stats boxes
  pdf.setTextColor(27, 79, 114)
  pdf.setFontSize(11)
  pdf.setDrawColor(233, 236, 239)

  const boxY = 50
  const boxes = [
    { label: 'إجمالي الحضور',     value: String(summary.totalAttendance) },
    { label: 'عدد الجلسات',        value: String(summary.totalSessions) },
    { label: 'متوسط الحضور/جلسة', value: String(summary.averagePerSession) },
  ]

  boxes.forEach((box, i) => {
    const x = 15 + i * 65
    pdf.setFillColor(248, 249, 250)
    pdf.roundedRect(x, boxY, 58, 28, 3, 3, 'FD')
    pdf.setFontSize(18)
    pdf.setFont('helvetica', 'bold')
    pdf.setTextColor(27, 79, 114)
    pdf.text(box.value, x + 29, boxY + 14, { align: 'center' })
    pdf.setFontSize(9)
    pdf.setFont('helvetica', 'normal')
    pdf.setTextColor(108, 117, 125)
    pdf.text(box.label, x + 29, boxY + 22, { align: 'center' })
  })

  // Top session
  pdf.setFontSize(11)
  pdf.setTextColor(27, 79, 114)
  pdf.text('أكثر جلسة حضوراً:', 195, 95, { align: 'right' })
  pdf.setTextColor(26, 26, 46)
  pdf.text(`${summary.topSessionTitle} — ${summary.topSessionCount} حاضر`, 195, 103, { align: 'right' })

  // Session table
  pdf.setFillColor(27, 79, 114)
  pdf.rect(15, 110, 180, 8, 'F')
  pdf.setTextColor(255, 255, 255)
  pdf.setFontSize(10)
  pdf.text('الجلسة', 185, 116, { align: 'right' })
  pdf.text('عدد الحضور', 80, 116, { align: 'center' })

  let y = 118
  summary.sessionChartData.forEach((row, i) => {
    const bg = i % 2 === 0 ? [255, 255, 255] : [248, 249, 250]
    pdf.setFillColor(bg[0], bg[1], bg[2])
    pdf.rect(15, y, 180, 8, 'F')
    pdf.setTextColor(26, 26, 46)
    pdf.setFontSize(9)
    pdf.text(row.name, 185, y + 6, { align: 'right' })
    pdf.text(String(row.attendance), 80, y + 6, { align: 'center' })
    y += 8
    if (y > 270) {
      pdf.addPage()
      y = 20
    }
  })

  // Footer
  pdf.setFontSize(8)
  pdf.setTextColor(108, 117, 125)
  pdf.text('هذا التقرير صادر تلقائياً من منصة EventLive — eventme.live', 105, 287, { align: 'center' })

  pdf.save(`تقرير_${data.event.title}_${new Date().toLocaleDateString('ar-SA').replace(/\//g, '-')}.pdf`)
}
