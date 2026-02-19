import { Users } from 'lucide-react'
import { useAttendanceCount } from '@/hooks/useAttendance'

interface AttendanceCounterProps {
  sessionId: string
  inline?:   boolean
}

export default function AttendanceCounter({ sessionId, inline = false }: AttendanceCounterProps) {
  const { data: count = 0, isLoading } = useAttendanceCount(sessionId)

  if (isLoading) {
    return <span className="skeleton h-4 w-16 rounded" />
  }

  if (count === 0) return null

  if (inline) {
    return (
      <span className="flex items-center gap-1 text-success text-sm font-semibold">
        <Users size={13} />
        {count.toLocaleString('ar-SA')} حاضر
      </span>
    )
  }

  return (
    <div className="flex items-center gap-2 bg-green-50 border border-green-100 rounded-card px-3 py-2">
      <Users size={16} className="text-success" />
      <div>
        <span className="text-lg font-bold text-success">{count.toLocaleString('ar-SA')}</span>
        <span className="text-xs text-textSecondary mr-1">مشارك مسجّل</span>
      </div>
    </div>
  )
}
