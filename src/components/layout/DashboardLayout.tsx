import { useState } from 'react'
import { Outlet, Link } from 'react-router-dom'
import { Menu, Bell, ChevronLeft } from 'lucide-react'
import DashboardSidebar from './DashboardSidebar'
import { useAuth } from '@/hooks/useAuth'

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <DashboardSidebar
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content area */}
      <div className="lg:mr-[260px] flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-surface border-b border-border h-14 flex items-center px-4 gap-3">
          {/* Mobile menu toggle */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-card text-textSecondary hover:bg-gray-100"
            aria-label="القائمة"
          >
            <Menu size={20} />
          </button>

          {/* Back to site */}
          <Link
            to="/"
            className="hidden sm:flex items-center gap-1 text-sm text-textSecondary hover:text-primary transition-colors"
          >
            <ChevronLeft size={15} className="rtl-flip" />
            الموقع الرئيسي
          </Link>

          <div className="flex-1" />

          {/* Notification bell */}
          <button className="p-2 rounded-card text-textSecondary hover:bg-gray-100 relative">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-live rounded-full" />
          </button>

          {/* User avatar */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold">
              {user?.email?.[0]?.toUpperCase() ?? 'م'}
            </div>
            <span className="hidden sm:block text-sm font-semibold text-textPrimary truncate max-w-[140px]">
              {user?.displayName ?? user?.email ?? 'المستخدم'}
            </span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
