import { Link } from 'react-router-dom'
import { Zap, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white mt-auto">
      <div className="container-base py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-bold text-xl">EventLive</span>
            </div>
            <p className="text-white/70 text-sm leading-loose max-w-xs">
              منصة الفعاليات الحكومية والتعليمية — نحوّل جداول الفعاليات إلى صفحات حية
              مع نظام حضور لحظي وأرشيف رقمي احترافي.
            </p>
            <div className="flex flex-col gap-2 mt-4 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <Mail size={14} />
                info@eventme.live
              </span>
              <span className="flex items-center gap-2">
                <Phone size={14} />
                +966 55 000 0000
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={14} />
                بريدة، منطقة القصيم — المملكة العربية السعودية
              </span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-4 text-white/90">المنصة</h4>
            <ul className="space-y-2 text-sm text-white/60">
              {[
                { label: 'كيف تعمل',    href: '/#how-it-works' },
                { label: 'الأسعار',      href: '/pricing'       },
                { label: 'استكشف الفعاليات', href: '/explore'   },
                { label: 'من نحن',       href: '/about'         },
                { label: 'تواصل معنا',   href: '/contact'       },
              ].map(l => (
                <li key={l.href}>
                  <Link to={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For orgs */}
          <div>
            <h4 className="font-bold mb-4 text-white/90">للجهات</h4>
            <ul className="space-y-2 text-sm text-white/60">
              {[
                { label: 'سجّل جهتك',      href: '/register' },
                { label: 'لوحة التحكم',    href: '/dashboard' },
                { label: 'طلب عرض',        href: '/contact'   },
                { label: 'الخطط المؤسسية', href: '/pricing'   },
              ].map(l => (
                <li key={l.href}>
                  <Link to={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/40">
          <p>© {year} EventLive. جميع الحقوق محفوظة.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-white/70 transition-colors">سياسة الخصوصية</Link>
            <Link to="/terms"   className="hover:text-white/70 transition-colors">شروط الاستخدام</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
