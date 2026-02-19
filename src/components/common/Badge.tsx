import { type ReactNode } from 'react'

type BadgeVariant = 'live' | 'upcoming' | 'ended' | 'draft' | 'success' | 'warning' | 'info' | 'neutral'

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
  dot?:     boolean
  size?:    'sm' | 'md'
}

const variantStyles: Record<BadgeVariant, string> = {
  live:     'bg-red-50 text-red-600 border border-red-200',
  upcoming: 'bg-blue-50 text-blue-700 border border-blue-200',
  ended:    'bg-gray-100 text-gray-500 border border-gray-200',
  draft:    'bg-yellow-50 text-yellow-700 border border-yellow-200',
  success:  'bg-green-50 text-green-700 border border-green-200',
  warning:  'bg-orange-50 text-orange-700 border border-orange-200',
  info:     'bg-blue-50 text-blue-700 border border-blue-200',
  neutral:  'bg-gray-100 text-gray-600 border border-gray-200',
}

const dotColors: Record<BadgeVariant, string> = {
  live:     'bg-red-500',
  upcoming: 'bg-blue-500',
  ended:    'bg-gray-400',
  draft:    'bg-yellow-500',
  success:  'bg-green-500',
  warning:  'bg-orange-500',
  info:     'bg-blue-500',
  neutral:  'bg-gray-400',
}

export default function Badge({ variant = 'neutral', children, dot = false, size = 'md' }: BadgeProps) {
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-[0.75rem] px-2.5 py-1'

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full font-bold leading-none',
        variantStyles[variant],
        sizeClass,
      ].join(' ')}
    >
      {dot && (
        <span
          className={[
            'rounded-full flex-shrink-0',
            dotColors[variant],
            variant === 'live' ? 'w-2 h-2 animate-pulse' : 'w-1.5 h-1.5',
          ].join(' ')}
        />
      )}
      {children}
    </span>
  )
}

// Convenience: EventStatusBadge
export function EventStatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = {
    live:      'live',
    published: 'upcoming',
    ended:     'ended',
    draft:     'draft',
    archived:  'neutral',
  }
  const labels: Record<string, string> = {
    live:      'جارية الآن 🔴',
    published: 'قادمة',
    ended:     'انتهت',
    draft:     'مسودة',
    archived:  'مؤرشفة',
  }
  const v = map[status] ?? 'neutral'
  return <Badge variant={v} dot={status === 'live'}>{labels[status] ?? status}</Badge>
}
