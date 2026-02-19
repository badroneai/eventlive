import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  PlusCircle,
  BarChart3,
  Settings,
  Zap,
  LogOut,
  X,
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

interface DashboardSidebarProps {
  mobileOpen: boolean
  onClose:    () => void
}

const navItems = [
  { label: 'الملخص',           icon: LayoutDashboard, href: '/dashboard'            },
  { label: 'فعالياتي',         icon: CalendarDays,    href: '/dashboard/events'     },
  { label: 'فعالية جديدة',     icon: PlusCircle,      href: '/dashboard/new-event'  },
  { label: 'التقارير',         icon: BarChart3,       href: '/dashboard/reports'    },
  { label: 'الإعدادات',        icon: Settings,        href: '/dashboard/settings'   },
]

export default function DashboardSidebar({ mobileOpen, onClose }: DashboardSidebarProps) {
  const { pathname }         = useLocation()
  const { handleLogout }     = useAuth()

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 border-b border-white/10 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <span className="font-bold text-white text-lg">EventLive</span>
        </Link>
        {/* Mobile close */}
        <button
          onClick={onClose}
          className="lg:hidden p-1 text-white/60 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(item => {
          const active = item.href === '/dashboard'
            ? pathname === '/dashboard'
            : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={onClose}
              className={[
                'flex items-center gap-3 px-4 py-3 rounded-card text-sm font-semibold',
                'transition-colors',
                active
                  ? 'bg-white/20 text-white'
                  : 'text-white/60 hover:bg-white/10 hover:text-white',
              ].join(' ')}
            >
              <item.icon size={18} className="flex-shrink-0" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom logout */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-card text-sm font-semibold text-white/60 hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut size={18} />
          تسجيل الخروج
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-[260px] bg-primary h-screen fixed top-0 right-0 z-40">
        {sidebarContent}
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={onClose} />
          <aside className="relative w-[260px] bg-primary h-full flex flex-col shadow-modal">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}
