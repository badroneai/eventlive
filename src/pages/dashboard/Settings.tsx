import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Save, Building2, Bell, CreditCard, Upload } from 'lucide-react'
import toast from 'react-hot-toast'
import PageHeader from '@/components/common/PageHeader'
import Button from '@/components/common/Button'
import { mockOrganizations } from '@/data/mockData'
import { formatShortDate } from '@/utils/dateUtils'

const ORG_ID = 'org-qassim-univ'

const orgSchema = z.object({
  name:    z.string().min(3, 'الاسم مطلوب'),
  email:   z.string().email('بريد إلكتروني صحيح'),
  phone:   z.string().optional(),
  city:    z.string().min(2, 'المدينة مطلوبة'),
  region:  z.string().min(2, 'المنطقة مطلوبة'),
  website: z.string().optional(),
  primaryColor: z.string(),
})

type OrgForm = z.infer<typeof orgSchema>

const SECTIONS = [
  { id: 'org',      label: 'معلومات الجهة',   icon: Building2 },
  { id: 'notif',    label: 'الإشعارات',         icon: Bell      },
  { id: 'billing',  label: 'خطة الاشتراك',      icon: CreditCard },
]

export default function Settings() {
  const [activeSection, setActiveSection] = useState('org')
  const org = mockOrganizations.find(o => o.id === ORG_ID)!

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<OrgForm>({
    resolver: zodResolver(orgSchema),
    defaultValues: {
      name:         org.name,
      email:        org.email,
      phone:        org.phone,
      city:         org.city,
      region:       org.region,
      website:      org.website,
      primaryColor: org.primaryColor,
    },
  })

  const watchedColor = watch('primaryColor')

  async function onSubmit(_data: OrgForm) {
    await new Promise(r => setTimeout(r, 800))
    toast.success('تم حفظ الإعدادات بنجاح')
  }

  const [notifications, setNotifications] = useState({
    newAttendance: true,
    dailySummary:  true,
    weeklyReport:  false,
    eventReminder: true,
  })

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="الإعدادات" subtitle="إدارة إعدادات جهتك وحسابك" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {SECTIONS.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={[
                  'w-full flex items-center gap-3 px-4 py-3 rounded-card text-sm font-semibold transition-colors text-right',
                  activeSection === s.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-textSecondary hover:bg-gray-100',
                ].join(' ')}
              >
                <s.icon size={16} />
                {s.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeSection === 'org' && (
            <form onSubmit={handleSubmit(onSubmit)} className="bg-surface rounded-card-lg border border-border p-6 space-y-5">
              <h3 className="font-bold text-textPrimary">معلومات الجهة</h3>

              {/* Logo upload */}
              <div>
                <label className="form-label">شعار الجهة</label>
                <div className="flex items-center gap-4">
                  {org.logo ? (
                    <img src={org.logo} alt="" className="w-16 h-16 object-contain border border-border rounded-card p-1" />
                  ) : (
                    <div className="w-16 h-16 rounded-card bg-gray-100 flex items-center justify-center text-2xl font-bold" style={{ color: watchedColor }}>
                      {org.name[0]}
                    </div>
                  )}
                  <button
                    type="button"
                    className="flex items-center gap-2 text-sm text-primary border border-primary/30 rounded-card px-3 py-2 hover:bg-primary/5 transition-colors"
                  >
                    <Upload size={14} />
                    رفع شعار جديد
                  </button>
                </div>
              </div>

              <div>
                <label className="form-label">اسم الجهة *</label>
                <input {...register('name')} className="form-input" />
                {errors.name && <p className="form-error">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">البريد الإلكتروني *</label>
                  <input {...register('email')} type="email" className="form-input" dir="ltr" style={{ textAlign: 'right' }} />
                  {errors.email && <p className="form-error">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="form-label">الهاتف</label>
                  <input {...register('phone')} className="form-input" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">المدينة *</label>
                  <input {...register('city')} className="form-input" />
                  {errors.city && <p className="form-error">{errors.city.message}</p>}
                </div>
                <div>
                  <label className="form-label">المنطقة *</label>
                  <input {...register('region')} className="form-input" />
                </div>
              </div>

              <div>
                <label className="form-label">الموقع الإلكتروني</label>
                <input {...register('website')} className="form-input" placeholder="https://org.edu.sa" dir="ltr" style={{ textAlign: 'right' }} />
              </div>

              <div>
                <label className="form-label">اللون المؤسسي</label>
                <div className="flex items-center gap-3">
                  <input {...register('primaryColor')} type="color" className="w-12 h-10 rounded-card border border-border cursor-pointer p-1" />
                  <span className="text-sm text-textSecondary">{watchedColor}</span>
                </div>
              </div>

              <Button type="submit" variant="primary" icon={<Save size={15} />} loading={isSubmitting}>
                حفظ التغييرات
              </Button>
            </form>
          )}

          {activeSection === 'notif' && (
            <div className="bg-surface rounded-card-lg border border-border p-6 space-y-5">
              <h3 className="font-bold text-textPrimary">إعدادات الإشعارات</h3>
              {[
                { key: 'newAttendance' as const, label: 'تسجيل حضور جديد',         desc: 'إشعار فوري عند تسجيل مشارك جديد' },
                { key: 'dailySummary'  as const, label: 'ملخص يومي',                desc: 'تقرير يومي بإجمالي الحضور' },
                { key: 'weeklyReport'  as const, label: 'تقرير أسبوعي',             desc: 'تقرير أسبوعي شامل على بريدك' },
                { key: 'eventReminder' as const, label: 'تذكير قبل الفعالية',      desc: 'تذكير بـ ٢٤ ساعة قبل كل فعالية' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <p className="font-semibold text-textPrimary text-sm">{item.label}</p>
                    <p className="text-xs text-textSecondary mt-0.5">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                    className={[
                      'w-11 h-6 rounded-full transition-colors relative',
                      notifications[item.key] ? 'bg-primary' : 'bg-gray-200',
                    ].join(' ')}
                    role="switch"
                    aria-checked={notifications[item.key]}
                  >
                    <span
                      className={[
                        'absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all',
                        notifications[item.key] ? 'right-1' : 'left-1',
                      ].join(' ')}
                    />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'billing' && (
            <div className="bg-surface rounded-card-lg border border-border p-6 space-y-5">
              <h3 className="font-bold text-textPrimary">خطة الاشتراك</h3>

              {/* Current plan */}
              <div className="bg-primary/5 border border-primary/20 rounded-card-lg p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-primary font-bold uppercase tracking-wide mb-1">الخطة الحالية</p>
                    <h4 className="text-lg font-bold text-textPrimary">
                      {org.plan === 'institutional' ? 'المؤسسي' : 'المجاني'}
                    </h4>
                    {org.planExpiresAt && (
                      <p className="text-sm text-textSecondary mt-1">
                        تنتهي في {formatShortDate(org.planExpiresAt)}
                      </p>
                    )}
                  </div>
                  <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    نشط
                  </span>
                </div>
              </div>

              {/* Features summary */}
              <div className="space-y-2 text-sm text-textSecondary">
                <p className="font-semibold text-textPrimary">ما يشمله اشتراكك:</p>
                {['فعاليات غير محدودة', 'حضور غير محدود', 'شهادات مخصصة', 'تقارير مفصلة', 'دعم أولوية'].map(f => (
                  <div key={f} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                    {f}
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-2 border-t border-border flex-wrap">
                <Button variant="primary" onClick={() => window.open('/pricing', '_blank')}>
                  تغيير الخطة
                </Button>
                <Button variant="secondary" onClick={() => window.open('/contact', '_blank')}>
                  تجديد الاشتراك
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
