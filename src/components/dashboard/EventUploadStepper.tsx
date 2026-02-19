import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Upload, FileText, Check, ChevronLeft, ChevronRight, Plus, Trash2, AlertCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '@/components/common/Button'
import { useCreateEvent, useCreateSession } from '@/hooks/useEvent'
import { validateNoOverlap } from '@/utils/sessionUtils'
import type { SessionCreateInput } from '@/types/session.types'
import type { EventType } from '@/types/event.types'
import { useAuthStore } from '@/store/authStore'

// ─── Step 1: Basic info schema ────────────────────────────

const step1Schema = z.object({
  title:       z.string().min(5, 'العنوان يجب أن يكون ٥ أحرف على الأقل'),
  type:        z.string(),
  startDate:   z.string().min(1, 'تاريخ البداية مطلوب'),
  endDate:     z.string().min(1, 'تاريخ النهاية مطلوب'),
  venueName:   z.string().min(3, 'اسم المكان مطلوب'),
  venueCity:   z.string().min(2, 'المدينة مطلوبة'),
  description: z.string().min(10, 'الوصف مطلوب ١٠ أحرف على الأقل'),
  primaryColor: z.string(),
  isPublic:    z.boolean(),
})

type Step1Data = z.infer<typeof step1Schema>

const STEPS = ['معلومات الفعالية', 'رفع الجدول', 'مراجعة الجلسات', 'معاينة ونشر']

const EVENT_TYPES: { value: EventType; label: string }[] = [
  { value: 'conference',  label: 'مؤتمر' },
  { value: 'ceremony',    label: 'حفل تكريم' },
  { value: 'workshop',    label: 'ورشة عمل' },
  { value: 'seminar',     label: 'ندوة' },
  { value: 'graduation',  label: 'حفل تخريج' },
  { value: 'other',       label: 'أخرى' },
]

interface SessionDraft extends SessionCreateInput {
  tempId: string
}

function generateTempId() { return `temp-${Date.now()}-${Math.random()}` }

export default function EventUploadStepper() {
  const [currentStep, setStep] = useState(0)
  const [step1Data,  setS1]    = useState<Step1Data | null>(null)
  const [sessions,   setSessions] = useState<SessionDraft[]>([])
  const [uploadFile, setFile]  = useState<File | null>(null)
  const [overlapErrors, setOverlapErrors] = useState<string[]>([])
  const [createdEventId, setCreatedEventId] = useState<string | null>(null)

  const { user }          = useAuthStore()
  const { mutateAsync: createEvent, isPending: creatingEvent } = useCreateEvent()
  const { mutateAsync: createSession, isPending: creatingSession } = useCreateSession()
  const navigate          = useNavigate()

  // ── Step 1 form ──
  const { register, handleSubmit, watch, formState: { errors } } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: { primaryColor: '#1B4F72', type: 'conference', isPublic: true },
  })

  const watchedColor = watch('primaryColor')

  async function onStep1Submit(data: Step1Data) {
    setS1(data)
    setStep(1)
  }

  // ── Step 2: file upload ──
  const onDrop = useCallback((files: File[]) => {
    if (files.length > 0) setFile(files[0])
  }, [])
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf':          ['.pdf'],
      'image/*':                  ['.png', '.jpg', '.jpeg'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/plain':               ['.txt'],
    },
    maxFiles: 1,
  })

  function addManualSession() {
    const startDefault = step1Data?.startDate
      ? new Date(step1Data.startDate).toISOString().slice(0, 16)
      : new Date().toISOString().slice(0, 16)
    setSessions(prev => [...prev, {
      tempId:       generateTempId(),
      title:        '',
      description:  '',
      speakerName:  '',
      speakerTitle: '',
      speakerOrg:   '',
      startTime:    startDefault,
      endTime:      startDefault,
      hall:         'القاعة الرئيسية',
      day:          1,
      order:        prev.length + 1,
      tags:         [],
    }])
  }

  function removeSession(tempId: string) {
    setSessions(prev => prev.filter(s => s.tempId !== tempId))
  }

  function updateSession(tempId: string, field: keyof SessionDraft, value: string | number) {
    setSessions(prev =>
      prev.map(s => s.tempId === tempId ? { ...s, [field]: value } : s)
    )
  }

  function validateAndNext() {
    const errors = sessions.reduce((acc, _s, _i) => {
      const dayErrors = validateNoOverlap(
        sessions.map(s => ({ ...s, id: s.tempId, eventId: '', attendanceCount: 0, status: 'upcoming' as const })),
        1,
      )
      return [...acc, ...dayErrors]
    }, [] as string[])
    setOverlapErrors(errors)
    if (errors.length === 0) setStep(3)
  }

  async function handlePublish(draft: boolean) {
    if (!step1Data || !user) return

    const eventId = await createEvent({
      title:        step1Data.title,
      description:  step1Data.description,
      type:         step1Data.type as EventType,
      startDate:    step1Data.startDate,
      endDate:      step1Data.endDate,
      venueName:    step1Data.venueName,
      venueCity:    step1Data.venueCity,
      primaryColor: step1Data.primaryColor,
      organizationId: 'org-qassim-univ', // Replace with actual org
      isPublic:     step1Data.isPublic,
      tags:         [],
    })

    for (const session of sessions) {
      const { tempId: _t, ...input } = session
      await createSession({ eventId, input })
    }

    setCreatedEventId(eventId)
    if (!draft) setStep(4)
    else navigate('/dashboard/events')
  }

  // ── Render ──
  return (
    <div className="max-w-3xl mx-auto">
      {/* Stepper header */}
      <div className="flex items-center gap-0 mb-8">
        {STEPS.map((label, i) => (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div className={[
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all',
                i < currentStep  ? 'bg-success text-white' :
                i === currentStep ? 'bg-primary text-white ring-4 ring-primary/20' :
                'bg-gray-200 text-textSecondary',
              ].join(' ')}>
                {i < currentStep ? <Check size={14} /> : i + 1}
              </div>
              <span className={[
                'text-xs mt-1 whitespace-nowrap hidden sm:block',
                i === currentStep ? 'text-primary font-semibold' : 'text-textSecondary',
              ].join(' ')}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={[
                'flex-1 h-0.5 mx-2 mt-[-12px]',
                i < currentStep ? 'bg-success' : 'bg-gray-200',
              ].join(' ')} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Basic info */}
      {currentStep === 0 && (
        <form onSubmit={handleSubmit(onStep1Submit)} className="space-y-5">
          <h2 className="text-xl font-bold text-textPrimary">معلومات الفعالية الأساسية</h2>

          <div>
            <label className="form-label">اسم الفعالية *</label>
            <input {...register('title')} className="form-input" placeholder="ملتقى التقنية والابتكار في التعليم العالي ٢٠٢٥" />
            {errors.title && <p className="form-error">{errors.title.message}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="form-label">نوع الفعالية *</label>
              <select {...register('type')} className="form-input">
                {EVENT_TYPES.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">اللون الرئيسي</label>
              <div className="flex items-center gap-3">
                <input
                  {...register('primaryColor')}
                  type="color"
                  className="w-12 h-10 rounded-card border border-border cursor-pointer p-1"
                />
                <div
                  className="flex-1 h-10 rounded-card border border-border flex items-center px-3 text-sm text-textSecondary"
                  style={{ background: watchedColor + '15' }}
                >
                  {watchedColor}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="form-label">تاريخ البداية *</label>
              <input {...register('startDate')} type="datetime-local" className="form-input" />
              {errors.startDate && <p className="form-error">{errors.startDate.message}</p>}
            </div>
            <div>
              <label className="form-label">تاريخ النهاية *</label>
              <input {...register('endDate')} type="datetime-local" className="form-input" />
              {errors.endDate && <p className="form-error">{errors.endDate.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="form-label">اسم المكان *</label>
              <input {...register('venueName')} className="form-input" placeholder="قاعة الملك عبدالعزيز للمؤتمرات" />
              {errors.venueName && <p className="form-error">{errors.venueName.message}</p>}
            </div>
            <div>
              <label className="form-label">المدينة *</label>
              <input {...register('venueCity')} className="form-input" placeholder="بريدة" />
              {errors.venueCity && <p className="form-error">{errors.venueCity.message}</p>}
            </div>
          </div>

          <div>
            <label className="form-label">وصف الفعالية *</label>
            <textarea
              {...register('description')}
              className="form-input resize-none"
              rows={3}
              placeholder="وصف مختصر لأهداف الفعالية ومحاورها الرئيسية..."
            />
            {errors.description && <p className="form-error">{errors.description.message}</p>}
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input {...register('isPublic')} type="checkbox" defaultChecked className="w-4 h-4 accent-primary" />
            <span className="text-sm text-textPrimary font-medium">
              فعالية عامة — تظهر في صفحة الاستكشاف
            </span>
          </label>

          <div className="flex justify-start pt-2">
            <Button type="submit" variant="primary" iconEnd={<ChevronLeft size={16} className="rtl-flip" />}>
              التالي
            </Button>
          </div>
        </form>
      )}

      {/* Step 2: Upload */}
      {currentStep === 1 && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-textPrimary">رفع جدول الفعالية</h2>

          <div
            {...getRootProps()}
            className={[
              'border-2 border-dashed rounded-card-lg p-10 text-center cursor-pointer transition-colors',
              isDragActive ? 'border-primary bg-blue-50' : 'border-border hover:border-primary/50',
            ].join(' ')}
          >
            <input {...getInputProps()} />
            <Upload size={40} className="mx-auto text-primary/40 mb-3" />
            {uploadFile ? (
              <div>
                <p className="font-bold text-textPrimary mb-1 flex items-center justify-center gap-2">
                  <FileText size={16} className="text-success" />
                  {uploadFile.name}
                </p>
                <p className="text-sm text-textSecondary">انقر لاستبداله</p>
              </div>
            ) : (
              <div>
                <p className="font-bold text-textPrimary mb-2">
                  اسحب الملف هنا أو انقر للاختيار
                </p>
                <p className="text-sm text-textSecondary">
                  يقبل: PDF، صورة (JPG/PNG)، Excel، نص عادي
                </p>
              </div>
            )}
          </div>

          <div className="relative flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-sm text-textSecondary">أو</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="text-center">
            <Button
              variant="secondary"
              onClick={() => { setStep(2); addManualSession() }}
              icon={<Plus size={16} />}
            >
              إدخال الجلسات يدوياً
            </Button>
          </div>

          <div className="flex justify-between">
            <Button variant="ghost" onClick={() => setStep(0)} icon={<ChevronRight size={16} className="rtl-flip" />}>
              السابق
            </Button>
            <Button variant="primary" onClick={() => setStep(2)} iconEnd={<ChevronLeft size={16} className="rtl-flip" />}>
              التالي
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Review sessions */}
      {currentStep === 2 && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-textPrimary">مراجعة الجلسات</h2>
            <Button variant="secondary" size="sm" icon={<Plus size={14} />} onClick={addManualSession}>
              إضافة جلسة
            </Button>
          </div>

          {overlapErrors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-card p-3 flex gap-2">
              <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                {overlapErrors.map((e, i) => (
                  <p key={i} className="text-sm text-red-600">{e}</p>
                ))}
              </div>
            </div>
          )}

          {sessions.length === 0 ? (
            <div className="text-center py-8 text-textSecondary text-sm">
              لا توجد جلسات — أضف جلسة أو ارجع لرفع الجدول
            </div>
          ) : (
            <div className="space-y-4">
              {sessions.map((session, _idx) => (
                <div key={session.tempId} className="border border-border rounded-card-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-textSecondary">جلسة {_idx + 1}</span>
                    <button onClick={() => removeSession(session.tempId)} className="p-1 text-red-400 hover:text-red-600">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div>
                    <label className="form-label">عنوان الجلسة</label>
                    <input
                      value={session.title}
                      onChange={e => updateSession(session.tempId, 'title', e.target.value)}
                      className="form-input"
                      placeholder="الجلسة الافتتاحية"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="form-label">وقت البداية</label>
                      <input
                        type="datetime-local"
                        value={session.startTime}
                        onChange={e => updateSession(session.tempId, 'startTime', e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="form-label">وقت النهاية</label>
                      <input
                        type="datetime-local"
                        value={session.endTime}
                        onChange={e => updateSession(session.tempId, 'endTime', e.target.value)}
                        className="form-input"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="form-label">اسم المتحدث</label>
                      <input
                        value={session.speakerName}
                        onChange={e => updateSession(session.tempId, 'speakerName', e.target.value)}
                        className="form-input"
                        placeholder="أ.د. محمد العمر"
                      />
                    </div>
                    <div>
                      <label className="form-label">القاعة</label>
                      <input
                        value={session.hall}
                        onChange={e => updateSession(session.tempId, 'hall', e.target.value)}
                        className="form-input"
                        placeholder="القاعة الرئيسية"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between">
            <Button variant="ghost" onClick={() => setStep(1)} icon={<ChevronRight size={16} className="rtl-flip" />}>
              السابق
            </Button>
            <Button variant="primary" onClick={validateAndNext} iconEnd={<ChevronLeft size={16} className="rtl-flip" />}>
              التالي
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Preview & Publish */}
      {currentStep === 3 && step1Data && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-textPrimary">معاينة ونشر</h2>

          {/* Preview card */}
          <div className="border border-border rounded-card-lg overflow-hidden">
            <div className="h-1.5 w-full" style={{ background: step1Data.primaryColor }} />
            <div className="p-5">
              <h3 className="text-lg font-bold text-textPrimary mb-2">{step1Data.title}</h3>
              <p className="text-sm text-textSecondary mb-3">{step1Data.description}</p>
              <div className="flex gap-4 text-sm text-textSecondary">
                <span>📅 {new Date(step1Data.startDate).toLocaleDateString('ar-SA')}</span>
                <span>📍 {step1Data.venueName}، {step1Data.venueCity}</span>
                <span>🎯 {sessions.length} جلسة</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 flex-wrap">
            <Button
              variant="primary"
              size="lg"
              loading={creatingEvent || creatingSession}
              onClick={() => handlePublish(false)}
            >
              انشر الآن 🚀
            </Button>
            <Button
              variant="secondary"
              loading={creatingEvent || creatingSession}
              onClick={() => handlePublish(true)}
            >
              احفظ مسودة
            </Button>
            <Button variant="ghost" onClick={() => setStep(2)} icon={<ChevronRight size={16} className="rtl-flip" />}>
              السابق
            </Button>
          </div>
        </div>
      )}

      {/* Step 5: Published */}
      {currentStep === 4 && createdEventId && (
        <div className="text-center py-10 space-y-4 animate-slide-up">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <Check size={32} className="text-success" />
          </div>
          <h2 className="text-2xl font-bold text-textPrimary">تم نشر الفعالية بنجاح! 🎉</h2>
          <p className="text-textSecondary">فعاليتك الآن متاحة للجمهور</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <a href={`/event/${createdEventId}`} target="_blank" rel="noreferrer">
              <Button variant="primary">عرض الفعالية</Button>
            </a>
            <Button variant="secondary" onClick={() => navigate('/dashboard/events')}>
              فعالياتي
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
