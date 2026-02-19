import { Star } from 'lucide-react'
import { motion } from 'framer-motion'
import { mockTestimonials } from '@/data/mockData'

export default function Testimonials() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container-base">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-textPrimary mb-3">
            ماذا يقول مستخدمونا؟
          </h2>
          <p className="text-textSecondary">آراء مسؤولين من جهات حكومية وتعليمية شريكة</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockTestimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface rounded-card-lg border border-border p-6 flex flex-col gap-4 hover:shadow-card-hover transition-shadow"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-accent fill-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-textSecondary leading-loose flex-1">
                "{t.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold text-textPrimary text-sm">{t.name}</p>
                  <p className="text-xs text-textSecondary">{t.title}، {t.organization}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
