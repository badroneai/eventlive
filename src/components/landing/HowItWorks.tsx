import { Upload, Eye, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

const STEPS = [
  {
    number: '١',
    icon: Upload,
    title: 'ارفع جدولك',
    desc: 'ارفع ملف PDF أو صورة أو Excel يحتوي على جدول فعاليتك — أو أدخل البيانات يدوياً في دقائق.',
    color: '#1B4F72',
  },
  {
    number: '٢',
    icon: Eye,
    title: 'راجع وخصّص',
    desc: 'راجع الجلسات التي استخرجناها تلقائياً، وأضف المتحدثين والقاعات، وخصّص ألوان جهتك.',
    color: '#2980B9',
  },
  {
    number: '٣',
    icon: Zap,
    title: 'انشر فوراً',
    desc: 'اضغط "انشر" وشارك الرابط — صفحة تفاعلية حية مع نظام حضور وشهادات رقمية فورية.',
    color: '#E67E22',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-20 bg-background">
      <div className="container-base">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-textPrimary mb-3">
            كيف تعمل المنصة؟
          </h2>
          <p className="text-textSecondary text-lg max-w-xl mx-auto">
            ثلاث خطوات بسيطة من الجدول الورقي إلى الحضور الرقمي
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 right-[16.67%] left-[16.67%] h-0.5 bg-gradient-to-l from-accent via-primary-light to-primary opacity-20" />

          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex flex-col items-center text-center"
            >
              {/* Icon circle */}
              <div className="relative mb-5">
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center shadow-md"
                  style={{ background: `${step.color}15`, border: `2px solid ${step.color}30` }}
                >
                  <step.icon size={36} style={{ color: step.color }} />
                </div>
                <div
                  className="absolute -top-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-white text-sm font-bold shadow"
                  style={{ background: step.color }}
                >
                  {step.number}
                </div>
              </div>

              <h3 className="text-xl font-bold text-textPrimary mb-2">{step.title}</h3>
              <p className="text-textSecondary text-sm leading-loose">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
