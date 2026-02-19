import { Zap, Clock, User, MapPin, ChevronDown } from 'lucide-react'
import type { Session } from '@/types/session.types'
import { formatTimeAr, getDurationLabel } from '@/utils/dateUtils'
import Button from '@/components/common/Button'

interface CurrentSessionBannerProps {
  session:     Session
  onCheckIn?:  () => void
  onScrollTo?: () => void
}

export default function CurrentSessionBanner({
  session,
  onCheckIn,
  onScrollTo,
}: CurrentSessionBannerProps) {
  return (
    <div className="bg-gradient-to-l from-accent/10 to-orange-50 border border-accent/30 rounded-card-lg p-4 md:p-5">
      {/* Live indicator */}
      <div className="flex items-center gap-2 mb-3">
        <span className="live-dot" />
        <span className="text-xs font-bold text-accent uppercase tracking-wide">
          الجلسة الجارية الآن
        </span>
        <Zap size={13} className="text-accent" />
      </div>

      {/* Session info */}
      <h3 className="text-lg font-bold text-textPrimary mb-2 leading-snug">
        {session.title}
      </h3>

      <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-textSecondary mb-4">
        <span className="flex items-center gap-1.5">
          <Clock size={13} className="text-accent/70" />
          {formatTimeAr(session.startTime)} – {formatTimeAr(session.endTime)}
          <span className="opacity-60">({getDurationLabel(session.startTime, session.endTime)})</span>
        </span>
        {session.speakerName && session.speakerName !== '——' && (
          <span className="flex items-center gap-1.5">
            <User size={13} className="text-accent/70" />
            {session.speakerName}
          </span>
        )}
        {session.hall && (
          <span className="flex items-center gap-1.5">
            <MapPin size={13} className="text-accent/70" />
            {session.hall}
          </span>
        )}
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <Button
          variant="accent"
          size="md"
          onClick={onCheckIn}
        >
          سجّل حضوري في هذه الجلسة
        </Button>
        {onScrollTo && (
          <button
            onClick={onScrollTo}
            className="flex items-center gap-1 text-sm text-accent hover:underline"
          >
            عرض الجدول الكامل
            <ChevronDown size={14} />
          </button>
        )}
      </div>
    </div>
  )
}
