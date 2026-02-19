import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { MapPin, CheckCircle } from 'lucide-react'
import confetti from 'canvas-confetti'
import type { Session } from '@/types/session.types'
import type { Event } from '@/types/event.types'
import type { Certificate } from '@/types/attendance.types'
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import CertificateCard from './CertificateCard'
import { useRegisterAttendance } from '@/hooks/useAttendance'
import { mockOrganizations } from '@/data/mockData'

const schema = z.object({
  attendeeName:  z.string().min(3, 'الاسم يجب أن يكون ٣ أحرف على الأقل'),
  attendeeEmail: z.string().email('البريد الإلكتروني غير صحيح'),
  attendeePhone: z.string().optional(),
  attendeeOrg:   z.string().min(2, 'اسم الجهة مطلوب'),
})

type FormData = z.infer<typeof schema>

interface CheckInModalProps {
  isOpen:   boolean
  onClose:  () => void
  session:  Session | null
  event:    Event | null
}

type Step = 'form' | 'success'

export default function CheckInModal({ isOpen, onClose, session, event }: CheckInModalProps) {
  const [step, setStep]       = useState<Step>('form')
  const [certificate, setCert] = useState<Certificate | null>(null)
  const [geoConsent, setGeoConsent] = useState(false)

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const { mutateAsync: registerAttendance, isPending } = useRegisterAttendance()

  const org = event ? mockOrganizations.find(o => o.id === event.organizationId) : null

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      setStep('form')
      setCert(null)
      reset()
      setGeoConsent(false)
    }
  }, [isOpen, reset])

  async function onSubmit(data: FormData) {
    if (!session || !event) return
    try {
      const result = await registerAttendance({
        sessionId:        session.id,
        eventId:          event.id,
        organizationId:   event.organizationId,
        formData:         data,
        sessionTitle:     session.title,
        eventTitle:       event.title,
        organizationName: org?.name ?? event.organizationId,
        organizationLogo: org?.logo,
        eventDate:        event.startDate,
      })

      setCert(result.certificate)
      setStep('success')

      // Confetti!
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#1B4F72', '#E67E22', '#27AE60', '#2980B9'],
      })
    } catch {
      // already-registered handled inside hook
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={step === 'form' ? 'تسجيل الحضور' : undefined}
      size={step === 'success' ? 'xl' : 'md'}
    >
      {step === 'form' && session && (
        <div>
          {/* Session info banner */}
          <div className="bg-blue-50 border border-blue-100 rounded-card p-3 mb-5">
            <p className="text-xs text-textSecondary mb-1">تسجّل حضورك في جلسة:</p>
            <p className="font-bold text-textPrimary text-sm">{session.title}</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <label className="form-label">الاسم الكامل *</label>
              <input
                {...register('attendeeName')}
                className="form-input"
                placeholder="محمد بن عبدالله العتيبي"
              />
              {errors.attendeeName && (
                <p className="form-error">{errors.attendeeName.message}</p>
              )}
            </div>

            <div>
              <label className="form-label">البريد الإلكتروني *</label>
              <input
                {...register('attendeeEmail')}
                type="email"
                className="form-input"
                placeholder="example@email.com"
                dir="ltr"
                style={{ textAlign: 'right' }}
              />
              {errors.attendeeEmail && (
                <p className="form-error">{errors.attendeeEmail.message}</p>
              )}
            </div>

            <div>
              <label className="form-label">
                الجوال
                <span className="text-textSecondary font-normal text-xs mr-1">(اختياري)</span>
              </label>
              <input
                {...register('attendeePhone')}
                type="tel"
                className="form-input"
                placeholder="05xxxxxxxx"
              />
            </div>

            <div>
              <label className="form-label">الجهة / الجامعة *</label>
              <input
                {...register('attendeeOrg')}
                className="form-input"
                placeholder="جامعة القصيم"
              />
              {errors.attendeeOrg && (
                <p className="form-error">{errors.attendeeOrg.message}</p>
              )}
            </div>

            {/* Geo consent */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={geoConsent}
                onChange={e => setGeoConsent(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-border accent-primary"
              />
              <div className="text-sm text-textSecondary leading-relaxed">
                <MapPin size={12} className="inline ml-1 text-primary" />
                أوافق على مشاركة موقعي الجغرافي لتحسين تقارير الحضور
                <span className="block text-xs opacity-70 mt-0.5">
                  الموقع لن يُشارك مع أطراف خارجية — يُستخدم لإحصائيات إقليمية فقط
                </span>
              </div>
            </label>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isPending}
            >
              سجّل الآن
            </Button>
          </form>
        </div>
      )}

      {step === 'success' && certificate && (
        <div className="animate-slide-up">
          {/* Success header */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-3">
              <CheckCircle size={28} className="text-success" />
            </div>
            <h3 className="text-xl font-bold text-textPrimary mb-1">
              تم تسجيل حضورك بنجاح! 🎉
            </h3>
            <p className="text-sm text-textSecondary">
              شهادتك الرقمية جاهزة للتحميل أدناه
            </p>
          </div>

          <CertificateCard certificate={certificate} />
        </div>
      )}
    </Modal>
  )
}
