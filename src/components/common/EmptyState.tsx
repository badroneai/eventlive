import { type ReactNode } from 'react'
import { Calendar } from 'lucide-react'
import Button from './Button'

interface EmptyStateProps {
  icon?:        ReactNode
  title:        string
  description?: string
  action?:      { label: string; onClick: () => void }
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4 text-gray-400">
        {icon ?? <Calendar size={28} />}
      </div>
      <h3 className="text-lg font-bold text-textPrimary mb-2">{title}</h3>
      {description && <p className="text-textSecondary text-sm max-w-sm leading-relaxed mb-6">{description}</p>}
      {action && (
        <Button onClick={action.onClick} size="md">
          {action.label}
        </Button>
      )}
    </div>
  )
}
