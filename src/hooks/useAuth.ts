import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { loginWithEmail, registerWithEmail, loginWithGoogle, logout } from '@/services/firebase'
import toast from 'react-hot-toast'

export function useAuth() {
  const { user, loading, error, initAuth, setError } = useAuthStore()

  useEffect(() => {
    const unsubscribe = initAuth()
    return unsubscribe
  }, [initAuth])

  async function handleLogin(email: string, password: string): Promise<boolean> {
    try {
      setError(null)
      await loginWithEmail(email, password)
      toast.success('مرحباً بك!')
      return true
    } catch (err: unknown) {
      const message = getAuthErrorMessage(err)
      setError(message)
      toast.error(message)
      return false
    }
  }

  async function handleRegister(email: string, password: string): Promise<boolean> {
    try {
      setError(null)
      await registerWithEmail(email, password)
      toast.success('تم إنشاء الحساب بنجاح!')
      return true
    } catch (err: unknown) {
      const message = getAuthErrorMessage(err)
      setError(message)
      toast.error(message)
      return false
    }
  }

  async function handleGoogleLogin(): Promise<boolean> {
    try {
      setError(null)
      await loginWithGoogle()
      toast.success('مرحباً بك!')
      return true
    } catch (err: unknown) {
      const message = getAuthErrorMessage(err)
      setError(message)
      toast.error(message)
      return false
    }
  }

  async function handleLogout(): Promise<void> {
    try {
      await logout()
      toast.success('تم تسجيل الخروج')
    } catch {
      toast.error('حدث خطأ أثناء تسجيل الخروج')
    }
  }

  return {
    user,
    loading,
    error,
    isLoggedIn: !!user,
    handleLogin,
    handleRegister,
    handleGoogleLogin,
    handleLogout,
  }
}

function getAuthErrorMessage(err: unknown): string {
  if (typeof err === 'object' && err !== null && 'code' in err) {
    const code = (err as { code: string }).code
    const messages: Record<string, string> = {
      'auth/invalid-api-key':         'وضع المعاينة: لا يوجد اتصال بـ Firebase. أضف بيانات Firebase في ملف .env للتسجيل.',
      'auth/invalid-credential':       'البريد الإلكتروني أو كلمة السر غير صحيحة',
      'auth/user-not-found':           'لا يوجد حساب بهذا البريد الإلكتروني',
      'auth/wrong-password':           'كلمة السر غير صحيحة',
      'auth/email-already-in-use':     'البريد الإلكتروني مستخدم بالفعل',
      'auth/weak-password':            'كلمة السر ضعيفة جداً — يجب أن تكون ٦ أحرف على الأقل',
      'auth/too-many-requests':        'تم تجاوز عدد المحاولات — حاول مجدداً لاحقاً',
      'auth/network-request-failed':   'تحقق من اتصالك بالإنترنت',
      'auth/popup-closed-by-user':     'تم إغلاق نافذة تسجيل الدخول',
    }
    return messages[code] ?? 'حدث خطأ غير متوقع — حاول مجدداً'
  }
  return 'حدث خطأ غير متوقع — حاول مجدداً'
}
