import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Phone, MessageCircle, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Button from '@/components/common/Button'

const schema = z.object({
  orgName:       z.string().min(3, 'اسم الجهة مطلوب'),
  orgType:       z.string().min(1, 'نوع الجهة مطلوب'),
  eventsPerYear: z.string().min(1, 'هذا الحقل مطلوب'),
  contactName:   z.string().min(3, 'الاسم مطلوب'),
  email:         z.string().email('بريد إلكتروني صحيح مطلوب'),
  phone:         z.string().optional(),
  message:       z.string().optional(),
})

type FormData = z.infer<typeof schema>

const ORG_TYPES = [
  'جامعة أو كلية', 'وزارة', 'هيئة حكومية', 'أمانة أو بلدية',
  'مستشفى أو مركز صحي', 'مدرسة أو معهد', 'شركة خاصة', 'أخرى',
]

const EVENTS_OPTIONS = ['١–١٠ فعاليات', '١١–٣٠ فعالية', '٣١–١٠٠ فعالية', 'أكثر من ١٠٠ فعالية']

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(_data: FormData) {
    // Simulate sending
    await new Promise(r => setTimeout(r, 1000))
    setSubmitted(true)
    toast.success('تم إرسال طلبك — سنتواصل معك خلال ٢٤ ساعة')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-14">
          <div className="container-base text-center max-w-xl">
            <p className="text-primary font-semibold text-sm mb-3 uppercase tracking-wider">تواصل معنا</p>
            <h1 className="text-4xl font-bold text-textPrimary mb-4">نحن هنا لخدمتكم</h1>
            <p className="text-textSecondary text-lg">
              اطلب عرضاً تجريبياً مجانياً أو تحدّث مع فريقنا لنفهم احتياجات جهتك
            </p>
          </div>
        </section>

        <section className="py-14 bg-white">
          <div className="container-base max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Contact info */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-textPrimary mb-4">طرق التواصل</h2>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-card bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail size={16} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-textSecondary">البريد الإلكتروني</p>
                        <p className="font-semibold text-sm text-textPrimary">info@eventme.live</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-card bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone size={16} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-textSecondary">الهاتف</p>
                        <p className="font-semibold text-sm text-textPrimary">+966 55 000 0000</p>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/966550000000"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-card-lg hover:bg-green-100 transition-colors"
                    >
                      <MessageCircle size={18} className="text-green-600" />
                      <span className="text-sm font-semibold text-green-700">
                        راسلنا على واتساب مباشرة
                      </span>
                    </a>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-card-lg p-4">
                  <p className="text-xs font-bold text-primary uppercase tracking-wide mb-2">
                    وقت الاستجابة
                  </p>
                  <p className="text-sm text-textSecondary leading-relaxed">
                    نرد على جميع الاستفسارات خلال يوم عمل واحد.
                    العروض التجريبية تُجدول خلال ٢٤–٤٨ ساعة.
                  </p>
                </div>
              </div>

              {/* Form */}
              <div className="md:col-span-2">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                      <CheckCircle size={32} className="text-success" />
                    </div>
                    <h3 className="text-xl font-bold text-textPrimary mb-2">تم إرسال طلبك!</h3>
                    <p className="text-textSecondary text-sm max-w-sm">
                      سيتواصل معك فريقنا خلال ٢٤ ساعة على البريد الإلكتروني الذي أدخلته.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    <h2 className="text-lg font-bold text-textPrimary mb-2">طلب عرض مخصص</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">اسم الجهة *</label>
                        <input {...register('orgName')} className="form-input" placeholder="جامعة القصيم" />
                        {errors.orgName && <p className="form-error">{errors.orgName.message}</p>}
                      </div>
                      <div>
                        <label className="form-label">نوع الجهة *</label>
                        <select {...register('orgType')} className="form-input">
                          <option value="">اختر النوع</option>
                          {ORG_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                        {errors.orgType && <p className="form-error">{errors.orgType.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="form-label">عدد الفعاليات سنوياً *</label>
                      <select {...register('eventsPerYear')} className="form-input">
                        <option value="">اختر</option>
                        {EVENTS_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                      {errors.eventsPerYear && <p className="form-error">{errors.eventsPerYear.message}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">اسم المسؤول *</label>
                        <input {...register('contactName')} className="form-input" placeholder="محمد العتيبي" />
                        {errors.contactName && <p className="form-error">{errors.contactName.message}</p>}
                      </div>
                      <div>
                        <label className="form-label">البريد الرسمي *</label>
                        <input {...register('email')} type="email" className="form-input" placeholder="m@org.gov.sa" dir="ltr" style={{ textAlign: 'right' }} />
                        {errors.email && <p className="form-error">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="form-label">الجوال <span className="text-textSecondary font-normal text-xs">(اختياري)</span></label>
                      <input {...register('phone')} type="tel" className="form-input" placeholder="05xxxxxxxx" />
                    </div>

                    <div>
                      <label className="form-label">ملاحظات إضافية <span className="text-textSecondary font-normal text-xs">(اختياري)</span></label>
                      <textarea
                        {...register('message')}
                        className="form-input resize-none"
                        rows={3}
                        placeholder="أي متطلبات خاصة أو أسئلة تودّ الاستفسار عنها..."
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      loading={isSubmitting}
                    >
                      إرسال طلب العرض
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
