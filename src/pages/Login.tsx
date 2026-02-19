import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Lock, Zap } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import Button from '@/components/common/Button'

const schema = z.object({
  email:    z.string().email('بريد إلكتروني صحيح مطلوب'),
  password: z.string().min(6, 'كلمة السر يجب أن تكون ٦ أحرف على الأقل'),
})

type FormData = z.infer<typeof schema>

export default function Login() {
  const { handleLogin, handleGoogleLogin, isLoggedIn, loading } = useAuth()
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    if (!loading && isLoggedIn) navigate('/dashboard', { replace: true })
  }, [isLoggedIn, loading, navigate])

  async function onSubmit(data: FormData) {
    const ok = await handleLogin(data.email, data.password)
    if (ok) navigate('/dashboard')
  }

  async function onGoogle() {
    const ok = await handleGoogleLogin()
    if (ok) navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 justify-center mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Zap size={20} className="text-white" />
            </div>
            <span className="font-bold text-2xl text-primary">EventLive</span>
          </Link>
          <h1 className="text-2xl font-bold text-textPrimary">مرحباً بعودتك</h1>
          <p className="text-textSecondary text-sm mt-1">سجّل دخولك للوصول للوحة التحكم</p>
        </div>

        <div className="bg-surface rounded-card-lg border border-border shadow-card p-6 md:p-8">
          {/* Google */}
          <button
            onClick={onGoogle}
            className="w-full flex items-center justify-center gap-3 border border-border rounded-card py-2.5 text-sm font-semibold text-textPrimary hover:bg-gray-50 transition-colors mb-5"
          >
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 002.38-5.88c0-.57-.05-.66-.15-1.18z" fill="#4285F4" />
              <path d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2.01c-.72.48-1.63.76-2.7.76-2.07 0-3.83-1.4-4.46-3.27H1.87v2.07A8 8 0 008.98 17z" fill="#34A853" />
              <path d="M4.52 10.54A4.8 4.8 0 014.27 9c0-.53.09-1.05.25-1.54V5.39H1.87A8 8 0 001 9c0 1.29.31 2.51.87 3.61l2.65-2.07z" fill="#FBBC05" />
              <path d="M8.98 4.19c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 001.87 5.4l2.65 2.07c.63-1.87 2.39-3.27 4.46-3.27z" fill="#EA4335" />
            </svg>
            تسجيل الدخول بـ Google
          </button>

          <div className="relative flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-textSecondary">أو بالبريد الإلكتروني</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <label className="form-label">البريد الإلكتروني</label>
              <div className="relative">
                <Mail size={16} className="absolute top-1/2 -translate-y-1/2 right-3 text-textSecondary" />
                <input
                  {...register('email')}
                  type="email"
                  className="form-input pr-9"
                  placeholder="your@email.com"
                  dir="ltr"
                  style={{ textAlign: 'right' }}
                />
              </div>
              {errors.email && <p className="form-error">{errors.email.message}</p>}
            </div>

            <div>
              <label className="form-label">كلمة السر</label>
              <div className="relative">
                <Lock size={16} className="absolute top-1/2 -translate-y-1/2 right-3 text-textSecondary" />
                <input
                  {...register('password')}
                  type="password"
                  className="form-input pr-9"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && <p className="form-error">{errors.password.message}</p>}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isSubmitting}
            >
              تسجيل الدخول
            </Button>
          </form>

          <p className="text-center text-sm text-textSecondary mt-5">
            ليس لديك حساب؟{' '}
            <Link to="/register" className="text-primary font-bold hover:underline">
              سجّل جهتك
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-textSecondary mt-4">
          بتسجيل الدخول توافق على{' '}
          <Link to="/terms" className="underline">شروط الاستخدام</Link>
          {' '}و{' '}
          <Link to="/privacy" className="underline">سياسة الخصوصية</Link>
        </p>
      </div>
    </div>
  )
}
