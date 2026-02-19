import { Check, X, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '@/components/common/Button'

const PLANS = [
  {
    id:        'free',
    name:      'المجاني',
    price:     '٠',
    period:    'دائماً',
    highlight: false,
    badge:     null,
    features: [
      { text: 'فعالية واحدة نشطة',          included: true  },
      { text: 'حتى ١٠٠ مشارك',               included: true  },
      { text: 'نظام الحضور الأساسي',          included: true  },
      { text: 'شهادات رقمية',                included: true  },
      { text: 'شعار EventLive في الصفحة',     included: true  },
      { text: 'تقارير مفصّلة',                included: false },
      { text: 'إخفاء شعار المنصة',           included: false },
      { text: 'دعم أولوية',                   included: false },
    ],
    cta:  'ابدأ مجاناً',
    href: '/register',
  },
  {
    id:        'institutional',
    name:      'المؤسسي',
    price:     '١٠,٠٠٠',
    period:    'ريال / سنة',
    highlight: true,
    badge:     'الأكثر طلباً',
    features: [
      { text: 'فعاليات غير محدودة',           included: true },
      { text: 'حضور غير محدود',               included: true },
      { text: 'نظام حضور متقدم + GPS',        included: true },
      { text: 'شهادات رقمية مخصّصة',          included: true },
      { text: 'إخفاء شعار المنصة',            included: true },
      { text: 'تقارير مفصّلة + PDF',           included: true },
      { text: 'شارة "شريك مؤسس"',             included: true },
      { text: 'دعم أولوية ٢٤/٧',              included: true },
    ],
    cta:  'اطلب عرضاً',
    href: '/contact',
  },
  {
    id:        'ministry',
    name:      'الوزارات',
    price:     '٢٥,٠٠٠',
    period:    'ريال / سنة',
    highlight: false,
    badge:     'للمؤسسات الكبرى',
    features: [
      { text: 'كل مزايا المؤسسي',              included: true },
      { text: 'نطاق فرعي مخصص',               included: true },
      { text: 'بيانات مباشرة عبر API',          included: true },
      { text: 'لوحة إدارة مركزية متعددة الجهات', included: true },
      { text: 'تكامل مع الأنظمة الحكومية',     included: true },
      { text: 'مدير حساب مخصص',               included: true },
      { text: 'نشر على السيرفر الخاص',         included: true },
      { text: 'عقد SLA مضمون',                included: true },
    ],
    cta:  'تواصل معنا',
    href: '/contact',
  },
]

export default function PricingCards({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? '' : 'py-16 md:py-20 bg-white'} id="pricing">
      {!compact && (
        <div className="container-base">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-textPrimary mb-3">
              خطط واضحة، أسعار شفافة
            </h2>
            <p className="text-textSecondary text-lg">
              ابدأ مجاناً — وطوّر عندما تنمو احتياجاتك
            </p>
          </div>
          <PricingGrid />
        </div>
      )}
      {compact && <PricingGrid />}
    </section>
  )
}

function PricingGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {PLANS.map((plan, i) => (
        <motion.div
          key={plan.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={[
            'rounded-card-lg border flex flex-col overflow-hidden relative',
            plan.highlight
              ? 'border-primary shadow-card-hover ring-2 ring-primary/20'
              : 'border-border',
          ].join(' ')}
        >
          {plan.badge && (
            <div className={[
              'absolute top-4 left-4 text-xs font-bold px-2.5 py-1 rounded-full',
              plan.highlight ? 'bg-primary text-white' : 'bg-accent text-white',
            ].join(' ')}>
              {plan.badge}
            </div>
          )}

          <div className={['p-6', plan.highlight ? 'bg-primary/5' : 'bg-surface'].join(' ')}>
            <h3 className="text-lg font-bold text-textPrimary mb-1">{plan.name}</h3>
            <div className="flex items-end gap-1 mt-2">
              <span className="text-4xl font-bold text-primary">{plan.price}</span>
              <span className="text-textSecondary text-sm mb-1">{plan.period}</span>
            </div>
          </div>

          <div className="p-6 flex flex-col flex-1 bg-surface">
            <ul className="space-y-2.5 flex-1 mb-6">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2.5 text-sm">
                  {f.included ? (
                    <Check size={14} className="text-success flex-shrink-0" />
                  ) : (
                    <X size={14} className="text-gray-300 flex-shrink-0" />
                  )}
                  <span className={f.included ? 'text-textPrimary' : 'text-textSecondary/50 line-through'}>
                    {f.text}
                  </span>
                </li>
              ))}
            </ul>
            <Link to={plan.href}>
              <Button
                variant={plan.highlight ? 'primary' : 'secondary'}
                fullWidth
                icon={plan.highlight ? <Zap size={14} /> : undefined}
              >
                {plan.cta}
              </Button>
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
