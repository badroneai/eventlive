import { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import LoadingSpinner from '@/components/common/LoadingSpinner'

// Lazy-loaded pages
const Landing    = lazy(() => import('@/pages/Landing'))
const About      = lazy(() => import('@/pages/About'))
const Pricing    = lazy(() => import('@/pages/Pricing'))
const Contact    = lazy(() => import('@/pages/Contact'))
const Explore    = lazy(() => import('@/pages/Explore'))
const EventPage  = lazy(() => import('@/pages/EventPage'))
const Login      = lazy(() => import('@/pages/Login'))
const Register   = lazy(() => import('@/pages/Register'))

// Dashboard pages
const DashboardOverview = lazy(() => import('@/pages/dashboard/DashboardOverview'))
const MyEvents          = lazy(() => import('@/pages/dashboard/MyEvents'))
const NewEvent          = lazy(() => import('@/pages/dashboard/NewEvent'))
const Reports           = lazy(() => import('@/pages/dashboard/Reports'))
const Settings          = lazy(() => import('@/pages/dashboard/Settings'))

// Layout
import DashboardLayout from '@/components/layout/DashboardLayout'

// Protected Route Guard
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuthStore()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

// Page wrapper with fade-in transition
function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-enter">
      {children}
    </div>
  )
}

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <LoadingSpinner size="lg" label="جارٍ التحميل..." />
        </div>
      }
    >
      <Routes>
        {/* ── Public Marketing Pages ──────────────────────── */}
        <Route path="/"        element={<PageWrapper><Landing /></PageWrapper>} />
        <Route path="/about"   element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/pricing" element={<PageWrapper><Pricing /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        <Route path="/explore" element={<PageWrapper><Explore /></PageWrapper>} />

        {/* ── Event Public Page ─────────────────────────── */}
        <Route path="/event/:id" element={<PageWrapper><EventPage /></PageWrapper>} />

        {/* ── Auth Pages ────────────────────────────────── */}
        <Route path="/login"    element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />

        {/* ── Dashboard (Protected) ─────────────────────── */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index            element={<PageWrapper><DashboardOverview /></PageWrapper>} />
          <Route path="events"    element={<PageWrapper><MyEvents /></PageWrapper>} />
          <Route path="new-event" element={<PageWrapper><NewEvent /></PageWrapper>} />
          <Route path="reports"   element={<PageWrapper><Reports /></PageWrapper>} />
          <Route path="settings"  element={<PageWrapper><Settings /></PageWrapper>} />
        </Route>

        {/* ── 404 Fallback ─────────────────────────────── */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4 text-center px-4">
      <div className="text-8xl font-bold text-primary opacity-20">٤٠٤</div>
      <h1 className="text-2xl font-bold text-textPrimary">الصفحة غير موجودة</h1>
      <p className="text-textSecondary max-w-sm">
        الرابط الذي تبحث عنه غير موجود أو ربما تم نقله.
      </p>
      <a href="/" className="btn-primary mt-2">
        العودة للرئيسية
      </a>
    </div>
  )
}
