interface LoadingSpinnerProps {
  size?:  'sm' | 'md' | 'lg'
  color?: string
  label?: string
}

export default function LoadingSpinner({
  size  = 'md',
  color = '#1B4F72',
  label,
}: LoadingSpinnerProps) {
  const sizes = { sm: 20, md: 32, lg: 48 }
  const px    = sizes[size]

  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        style={{ animation: 'spin 0.8s linear infinite' }}
      >
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2.5" strokeOpacity="0.2" />
        <path
          d="M12 2a10 10 0 0 1 10 10"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      {label && <p className="text-sm text-textSecondary">{label}</p>}
    </div>
  )
}
