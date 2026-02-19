import PageHeader from '@/components/common/PageHeader'
import EventUploadStepper from '@/components/dashboard/EventUploadStepper'

export default function NewEvent() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="إنشاء فعالية جديدة"
        subtitle="أدخل تفاصيل فعاليتك ثم ارفع الجدول أو أدخله يدوياً"
        breadcrumb={[
          { label: 'الملخص', href: '/dashboard' },
          { label: 'فعالية جديدة' },
        ]}
      />
      <EventUploadStepper />
    </div>
  )
}
