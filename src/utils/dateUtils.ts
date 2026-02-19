import { format, formatDistance, isToday, isTomorrow, differenceInMinutes, differenceInHours, parseISO } from 'date-fns'
import { ar } from 'date-fns/locale'

// ─── Format helpers ───────────────────────────────────────

export function formatDateAr(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'EEEE، d MMMM yyyy', { locale: ar })
  } catch {
    return dateStr
  }
}

export function formatTimeAr(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'hh:mm a', { locale: ar })
  } catch {
    return dateStr
  }
}

export function formatShortDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'd MMM yyyy', { locale: ar })
  } catch {
    return dateStr
  }
}

export function formatDateRange(startStr: string, endStr: string): string {
  try {
    const start = parseISO(startStr)
    const end   = parseISO(endStr)
    const startFmt = format(start, 'd MMM', { locale: ar })
    const endFmt   = format(end, 'd MMM yyyy', { locale: ar })
    return `${startFmt} – ${endFmt}`
  } catch {
    return `${startStr} - ${endStr}`
  }
}

// ─── Hijri conversion (simplified display) ──────────────

export function toHijriApprox(dateStr: string): string {
  try {
    const date = parseISO(dateStr)
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
      day:   'numeric',
      month: 'long',
      year:  'numeric',
    }).format(date)
  } catch {
    return ''
  }
}

// ─── Relative / countdown ────────────────────────────────

export function getEventStatus(startStr: string, endStr: string): 'upcoming' | 'live' | 'ended' {
  const now   = new Date()
  const start = parseISO(startStr)
  const end   = parseISO(endStr)
  if (now < start) return 'upcoming'
  if (now > end)   return 'ended'
  return 'live'
}

export function getSessionStatus(startStr: string, endStr: string): 'upcoming' | 'live' | 'ended' {
  return getEventStatus(startStr, endStr)
}

export function getCountdownLabel(startStr: string): string {
  const now   = new Date()
  const start = parseISO(startStr)
  const mins  = differenceInMinutes(start, now)
  const hours = differenceInHours(start, now)

  if (mins < 0)  return 'انتهت'
  if (mins < 1)  return 'تبدأ الآن'
  if (mins < 60) return `تبدأ خلال ${mins} دقيقة`
  if (hours < 24) return `تبدأ خلال ${hours} ساعة`

  if (isToday(start))    return 'اليوم'
  if (isTomorrow(start)) return 'غداً'

  return formatDistance(start, now, { locale: ar, addSuffix: true })
}

export function getDurationLabel(startStr: string, endStr: string): string {
  const mins = differenceInMinutes(parseISO(endStr), parseISO(startStr))
  if (mins < 60) return `${mins} دقيقة`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  if (m === 0) return `${h} ساعة`
  return `${h} ساعة و${m} دقيقة`
}

// ─── Numeric Arabic ──────────────────────────────────────

export function toArabicNumerals(num: number | string): string {
  return String(num).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[parseInt(d)])
}

export function formatArabicNumber(num: number): string {
  return new Intl.NumberFormat('ar-SA').format(num)
}

// ─── Day grouping ────────────────────────────────────────

export function getDayLabel(dayNum: number, eventStartDate: string): string {
  try {
    const start = parseISO(eventStartDate)
    start.setDate(start.getDate() + dayNum - 1)
    return format(start, 'EEEE، d MMM', { locale: ar })
  } catch {
    return `اليوم ${dayNum}`
  }
}
