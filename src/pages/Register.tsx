import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Zap, Check } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import Button from '@/components/common/Button'
import type { OrgType } from '@/types/organization.types'

const ORG_TYPES: { value: OrgType; label: string }[] = [
  { value: 'university',        label: 'جامعة أو كلية' },
  { value: 'ministry',          label: 'وزارة' },
  { value: 'government_entity', label: 'هيئة حكومية' },
  { value: 'municipality',      label: 'أمانة أو بلدية' },
  { value: 'hospital',          label: 'مستشفى أو مركز صحي' },
  { value: 'school',            label: 'مدرسة أو معهد' },
  { value: 'other',             label: 'أخرى' },
]

const SAUDI_REGIONS = [
  'الرياض', 'مكة المكرمة', 'المدينة المنورة', 'القصيم', 'الشرقية',
  'عسير', 'تبوك', 'حائل', 'الحدود الشمالية', 'جازان', 'نجران', 'الباحة', 'الجوف',
]

const schema = z.object({
  orgName:     z.string().min(3, 'اسم الجهة مطلوب'),
  orgType:     z.enum(['university','ministry','government_entity','municipality','hospital','school','other'] as const),
  adminName:   z.string().min(3, 'اسم المسؤول مطلوب'),
  city:        z.string().min(2, 'المدينة مطلوبة'),
  region:      z.string().min(2, 'المنطقة مطلوبة'),
  email:       z.string().email('بريد إلكتروني صحيح مطلوب'),
  password:    z.string().min(6, 'كلمة السر يجب أن تكون ٦ أحرف على الأقل'),
  confirmPass: z.string(),
}).refine(d => d.password === d.confirmPass, {
  message: 'كلمتا السر غير متطابقتين',
  path: ['confirmPass'],
})

type FormData = z.infer<typeof schema>

export default function Register() {
  const [step, setStep] = useState<1 | 2>(1)
  const { handleRegister } = useAuth()
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { orgType: 'university' },
  })

  async function onSubmit(data: FormData) {
    const ok = await handleRegister(data.email, data.password)
    if (ok) navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 justify-center mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Zap size={20} className="text-white" />
            </div>
            <span className="font-bold text-2xl text-primary">EventLive</span>
          </Link>
          <h1 className="text-2xl font-bold text-textPrimary">سجّل جهتك</h1>
          <p className="text-textSecondary text-sm mt-1">
            ابدأ مجاناً — لا يلزم بطاقة ائتمان
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-6 justify-center">
          {[1, 2].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={[
                'w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold',
                s < step  ? 'bg-success text-white' :
                s === step ? 'bg-primary text-white' :
                'bg-gray-200 text-textSecondary',
              ].join(' ')}>
                {s < step ? <Check size={12} /> : s}
              </div>
              {s < 2 && <div className={['w-12 h-0.5', s < step ? 'bg-success' : 'bg-gray-200'].join(' ')} />}
            </div>
          ))}
        </div>

        <div className="bg-surface rounded-card-lg border border-border shadow-card p-6 md:p-8">
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {step === 1 && (
              <div className="space-y-4 animate-fade-in">
                <h2 className="font-bold text-textPrimary mb-4">معلومات الجهة</h2>

                <div>
                  <label className="form-label">اسم الجهة *</label>
                  <input {...register('orgName')} className="form-input" placeholder="جامعة القصيم" />
                  {errors.orgName && <p className="form-error">{errors.orgName.message}</p>}
                </div>

                <div>
                  <label className="form-label">نوع الجهة *</label>
                  <select {...register('orgType')} className="form-input">
                    {ORG_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>

                <div>
                  <label className="form-label">اسم المسؤول *</label>
                  <input {...register('adminName')} className="form-input" placeholder="محمد بن عبدالله العمر" />
                  {errors.adminName && <p className="form-error">{errors.adminName.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="form-label">المدينة *</label>
                    <input {...register('city')} className="form-input" placeholder="بريدة" />
                    {errors.city && <p className="form-error">{errors.city.message}</p>}
                  </div>
                  <div>
                    <label className="form-label">المنطقة *</label>
                    <select {...register('region')} className="form-input">
                      <option value="">اختر</option>
                      {SAUDI_REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                    {errors.region && <p className="form-error">{errors.region.message}</p>}
                  </div>
                </div>

                <Button type="button" variant="primary" size="lg" fullWidth onClick={() => setStep(2)}>
                  التالي
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-fade-in">
                <h2 className="font-bold text-textPrimary mb-4">بيانات الدخول</h2>

                <div>
                  <label className="form-label">البريد الرسمي *</label>
                  <input
                    {...register('email')}
                    type="email"
                    className="form-input"
                    placeholder="admin@org.edu.sa"
                    dir="ltr"
                    style={{ textAlign: 'right' }}
                  />
                  {errors.email && <p className="form-error">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="form-label">كلمة السر *</label>
                  <input {...register('password')} type="password" className="form-input" placeholder="٦ أحرف على الأقل" />
                  {errors.password && <p className="form-error">{errors.password.message}</p>}
                </div>

                <div>
                  <label className="form-label">تأكيد كلمة السر *</label>
                  <input {...register('confirmPass')} type="password" className="form-input" placeholder="أعد كتابة كلمة السر" />
                  {errors.confirmPass && <p className="form-error">{errors.confirmPass.message}</p>}
                </div>

                <div className="flex gap-2">
                  <Button type="button" variant="ghost" onClick={() => setStep(1)}>السابق</Button>
                  <Button type="submit" variant="primary" size="lg" fullWidth loading={isSubmitting}>
                    إنشاء الحساب مجاناً
                  </Button>
                </div>
              </div>
            )}
          </form>

          <p className="text-center text-sm text-textSecondary mt-5">
            لديك حساب بالفعل؟{' '}
            <Link to="/login" className="text-primary font-bold hover:underline">سجّل دخولك</Link>
          </p>
        </div>

        {/* Free plan features */}
        <div className="mt-4 bg-surface border border-border rounded-card-lg p-4">
          <p className="text-xs font-bold text-textPrimary mb-2">✨ ما تحصل عليه مجاناً:</p>
          <ul className="space-y-1">
            {['فعالية واحدة نشطة', 'حتى ١٠٠ مشارك', 'شهادات رقمية', 'نظام حضور أساسي'].map(f => (
              <li key={f} className="flex items-center gap-2 text-xs text-textSecondary">
                <Check size={11} className="text-success" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
