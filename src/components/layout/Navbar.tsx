import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Zap, LogOut, LayoutDashboard } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import Button from '@/components/common/Button'

const navLinks = [
  { label: 'الرئيسية',  href: '/'        },
  { label: 'استكشف',    href: '/explore'  },
  { label: 'الأسعار',   href: '/pricing'  },
  { label: 'من نحن',    href: '/about'    },
  { label: 'تواصل معنا', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen]      = useState(false)
  const { pathname }         = useLocation()
  const { isLoggedIn, handleLogout } = useAuth()

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-border">
      <div className="container-base">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-bold text-xl text-primary">EventLive</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={[
                  'px-4 py-2 rounded-card text-sm font-semibold transition-colors',
                  pathname === link.href
                    ? 'text-primary bg-blue-50'
                    : 'text-textSecondary hover:text-primary hover:bg-gray-50',
                ].join(' ')}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-2">
            {isLoggedIn ? (
              <>
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm" icon={<LayoutDashboard size={15} />}>
                    لوحة التحكم
                  </Button>
                </Link>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<LogOut size={15} />}
                  onClick={handleLogout}
                >
                  خروج
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">دخول</Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">ابدأ مجاناً</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-card text-textSecondary hover:bg-gray-100"
            onClick={() => setOpen(o => !o)}
            aria-label="القائمة"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-border py-3 animate-fade-in">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setOpen(false)}
                className={[
                  'block px-4 py-3 text-sm font-semibold rounded-card transition-colors mb-1',
                  pathname === link.href
                    ? 'text-primary bg-blue-50'
                    : 'text-textSecondary hover:bg-gray-50',
                ].join(' ')}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 mt-3 pt-3 border-t border-border">
              {isLoggedIn ? (
                <>
                  <Link to="/dashboard" className="flex-1" onClick={() => setOpen(false)}>
                    <Button variant="secondary" size="sm" fullWidth>لوحة التحكم</Button>
                  </Link>
                  <Button variant="ghost" size="sm" onClick={handleLogout}>خروج</Button>
                </>
              ) : (
                <>
                  <Link to="/login" className="flex-1" onClick={() => setOpen(false)}>
                    <Button variant="secondary" size="sm" fullWidth>دخول</Button>
                  </Link>
                  <Link to="/register" className="flex-1" onClick={() => setOpen(false)}>
                    <Button variant="primary" size="sm" fullWidth>ابدأ مجاناً</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
