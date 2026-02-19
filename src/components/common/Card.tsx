import { type HTMLAttributes, type ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children:  ReactNode
  variant?:  'default' | 'elevated' | 'flat' | 'bordered'
  padding?:  'none' | 'sm' | 'md' | 'lg'
  hover?:    boolean
}

const variantClasses = {
  default:  'bg-surface shadow-card border border-border',
  elevated: 'bg-surface shadow-card-hover border border-border',
  flat:     'bg-surface border border-border',
  bordered: 'bg-surface border-2 border-primary/20',
}

const paddingClasses = {
  none: '',
  sm:   'p-3',
  md:   'p-5',
  lg:   'p-6 md:p-8',
}

export default function Card({
  children,
  variant = 'default',
  padding = 'md',
  hover   = false,
  className = '',
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={[
        'rounded-card-lg',
        variantClasses[variant],
        paddingClasses[padding],
        hover ? 'transition-shadow hover:shadow-card-hover cursor-pointer' : '',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}
