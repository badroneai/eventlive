import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Play, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '@/components/common/Button'
import { platformStats } from '@/data/mockData'

const TICKER_ORGS = [
  'جامعة القصيم', 'أمانة منطقة القصيم', 'وزارة الصحة',
  'مستشفى الملك فهد التعليمي', 'جامعة الملك سعود', 'وزارة التعليم',
  'هيئة الهلال الأحمر', 'جامعة القصيم', 'أمانة الرياض',
]

export default function HeroSection() {
  const [count, setCount] = useState({
    events:  0,
    orgs:    0,
    members: 0,
  })

  // Animated counters
  useEffect(() => {
    const duration = 1500
    const steps    = 40
    const interval = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps
      setCount({
        events:  Math.round(platformStats.totalEvents * progress),
        orgs:    Math.round(platformStats.totalOrganizations * progress),
        members: Math.round(platformStats.totalAttendance * progress),
      })
      if (step >= steps) clearInterval(timer)
    }, interval)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative overflow-hidden bg-gradient-to-bl from-primary/5 via-white to-blue-50 py-16 md:py-24">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="container-base relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6"
          >
            <Zap size={14} />
            منصة الفعاليات الحكومية والتعليمية
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-textPrimary leading-tight mb-5"
          >
            حوّل جدول فعاليتك
            <span className="block text-primary">إلى صفحة حية في دقائق</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-textSecondary leading-loose mb-8 max-w-2xl mx-auto"
          >
            ارفع جدول فعاليتك — PDF أو صورة أو Excel — وسنحوّله فوراً إلى صفحة ويب 
            تفاعلية مع نظام حضور لحظي وشهادات رقمية وأرشيف تلقائي.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-3 justify-center flex-wrap"
          >
            <Link to="/register">
              <Button
                variant="primary"
                size="lg"
                iconEnd={<ArrowLeft size={18} className="rtl-flip" />}
              >
                ابدأ مجاناً الآن
              </Button>
            </Link>
            <Link to="/explore">
              <Button
                variant="secondary"
                size="lg"
                icon={<Play size={16} />}
              >
                شاهد مثالاً حياً
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 overflow-hidden"
        >
          <p className="text-center text-xs text-textSecondary mb-3 font-medium uppercase tracking-wider">
            يثق بنا أكثر من {platformStats.totalOrganizations} جهة حكومية وتعليمية
          </p>
          <div className="relative flex">
            <div className="flex gap-6 animate-[ticker_20s_linear_infinite] whitespace-nowrap">
              {[...TICKER_ORGS, ...TICKER_ORGS].map((org, i) => (
                <span
                  key={i}
                  className="text-sm font-semibold text-textSecondary/60 bg-gray-100 px-4 py-1.5 rounded-full flex-shrink-0"
                >
                  {org}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Live counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 grid grid-cols-3 gap-4 max-w-2xl mx-auto"
        >
          {[
            { label: 'فعالية منفّذة',      value: count.events  },
            { label: 'جهة شريكة',           value: count.orgs    },
            { label: 'مشارك مسجّل',         value: count.members },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">
                {stat.value.toLocaleString('ar-SA')}+
              </div>
              <div className="text-sm text-textSecondary mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
