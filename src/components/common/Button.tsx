import { type ButtonHTMLAttributes, type ReactNode } from 'react'
import LoadingSpinner from './LoadingSpinner'

type Variant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'danger'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:  Variant
  size?:     Size
  loading?:  boolean
  icon?:     ReactNode
  iconEnd?:  ReactNode
  fullWidth?: boolean
  children:  ReactNode
}

const variantClasses: Record<Variant, string> = {
  primary:   'bg-primary text-white hover:bg-primary-light active:scale-[0.98] shadow-sm hover:shadow-md',
  secondary: 'bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white',
  accent:    'bg-accent text-white hover:bg-orange-600 active:scale-[0.98]',
  ghost:     'bg-transparent text-textPrimary hover:bg-gray-100',
  danger:    'bg-red-500 text-white hover:bg-red-600 active:scale-[0.98]',
}

const sizeClasses: Record<Size, string> = {
  sm:  'text-sm px-3 py-1.5 gap-1.5',
  md:  'text-[0.9375rem] px-5 py-2.5 gap-2',
  lg:  'text-base px-7 py-3 gap-2.5',
}

export default function Button({
  variant  = 'primary',
  size     = 'md',
  loading  = false,
  icon,
  iconEnd,
  fullWidth,
  disabled,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      {...props}
      disabled={isDisabled}
      className={[
        'inline-flex items-center justify-center font-semibold rounded-card',
        'transition-all duration-200 whitespace-nowrap font-cairo',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        isDisabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
        className,
      ].join(' ')}
    >
      {loading ? (
        <LoadingSpinner size="sm" color={variant === 'secondary' || variant === 'ghost' ? '#1B4F72' : '#fff'} />
      ) : icon ? (
        icon
      ) : null}
      {children}
      {!loading && iconEnd}
    </button>
  )
}
