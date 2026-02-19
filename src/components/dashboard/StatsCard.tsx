import { type ReactNode } from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface StatsCardProps {
  title:      string
  value:      string | number
  subtitle?:  string
  icon?:      ReactNode
  trend?:     { value: number; label: string }
  color?:     string
}

export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = '#1B4F72',
}: StatsCardProps) {
  const trendPositive = (trend?.value ?? 0) > 0
  const trendNeutral  = (trend?.value ?? 0) === 0

  return (
    <div className="bg-surface rounded-card-lg border border-border p-5 hover:shadow-card-hover transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-textSecondary font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-textPrimary leading-none">
            {typeof value === 'number' ? value.toLocaleString('ar-SA') : value}
          </p>
          {subtitle && (
            <p className="text-xs text-textSecondary mt-1.5">{subtitle}</p>
          )}
          {trend && (
            <div className={[
              'flex items-center gap-1 mt-2 text-xs font-semibold',
              trendNeutral  ? 'text-textSecondary' :
              trendPositive ? 'text-success'       : 'text-red-500',
            ].join(' ')}>
              {trendNeutral  ? <Minus size={12} /> :
               trendPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {Math.abs(trend.value)}% {trend.label}
            </div>
          )}
        </div>
        {icon && (
          <div
            className="w-11 h-11 rounded-card flex items-center justify-center flex-shrink-0"
            style={{ background: color + '18', color }}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}
