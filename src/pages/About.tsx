import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { mockOrganizations } from '@/data/mockData'
import { CheckCircle, Award, Globe, Shield } from 'lucide-react'

const VALUES = [
  { icon: CheckCircle, title: 'البساطة أولاً',      desc: 'لا تغيّر الجهة سلوكها — المنصة تتكيّف معها.' },
  { icon: Award,       title: 'التوثيق الرقمي',     desc: 'كل فعالية تُوثَّق تلقائياً في أرشيف لا يُفقد.' },
  { icon: Globe,       title: 'السياق المحلي',      desc: 'مبنية للمؤسسات السعودية باللغة والبروتوكول الصحيح.' },
  { icon: Shield,      title: 'الأمان والخصوصية',   desc: 'بيانات الجهة محمية وفق متطلبات نظام حماية البيانات.' },
]

export default function About() {
  const foundingPartners = mockOrganizations.filter(o => o.isFoundingPartner)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-14">
          <div className="container-base max-w-3xl text-center">
            <p className="text-primary font-semibold text-sm mb-3 uppercase tracking-wider">من نحن</p>
            <h1 className="text-4xl font-bold text-textPrimary mb-5">
              الأرشيف الرقمي المؤسسي لفعاليات المملكة
            </h1>
            <p className="text-textSecondary text-lg leading-loose">
              EventLive وُلدت في منطقة القصيم من قلب العمل الاحتفالي والبروتوكولي.
              رأينا مئات الفعاليات الراقية تُنفَّذ ثم تختفي دون أثر رقمي — وقررنا تغيير ذلك.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-14 bg-white">
          <div className="container-base max-w-3xl">
            <h2 className="text-2xl font-bold text-textPrimary mb-6">القصة</h2>
            <div className="prose text-textSecondary leading-loose space-y-4">
              <p>
                بعد أكثر من ١٤ عاماً في إدارة البروتوكول والشؤون الاحتفالية بجامعة القصيم،
                لاحظت نمطاً متكرراً: الجهات الحكومية والتعليمية تُنفّذ فعاليات على أعلى مستوى،
                لكنّها تفتقر إلى أثر رقمي يُوثّق هذه الإنجازات ويقيس أثرها.
              </p>
              <p>
                الإعلان عن فعالية يتم عبر تغريدة أو واتساب، ثم تنتهي الفعالية وتختفي البيانات.
                لا سجلات حضور موثوقة، لا شهادات رقمية، لا تقارير أثر — فقط صور في أرشيف مدير المكتب.
              </p>
              <p>
                EventLive جاءت لتقول: <strong className="text-textPrimary">لا يجب أن يكون هكذا.</strong>
                {' '}الجهة لا تحتاج لتغيير أي شيء في طريقة عملها — فقط ترفع الجدول وتضغط نشر.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-14 bg-background">
          <div className="container-base">
            <h2 className="text-2xl font-bold text-textPrimary mb-8 text-center">قيمنا</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {VALUES.map((v, i) => (
                <div key={i} className="bg-surface rounded-card-lg border border-border p-5 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <v.icon size={22} className="text-primary" />
                  </div>
                  <h3 className="font-bold text-textPrimary mb-2">{v.title}</h3>
                  <p className="text-sm text-textSecondary leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founding partners */}
        {foundingPartners.length > 0 && (
          <section className="py-14 bg-white">
            <div className="container-base max-w-3xl">
              <h2 className="text-2xl font-bold text-textPrimary mb-2 text-center">الشركاء المؤسسون</h2>
              <p className="text-textSecondary text-center mb-8 text-sm">
                الجهات التي آمنت بالفكرة من اليوم الأول وساهمت في تشكيل المنصة
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {foundingPartners.map(org => (
                  <div
                    key={org.id}
                    className="flex items-center gap-4 bg-surface border border-border rounded-card-lg p-4"
                  >
                    {org.logo ? (
                      <img src={org.logo} alt={org.name} className="w-14 h-14 object-contain flex-shrink-0" />
                    ) : (
                      <div
                        className="w-14 h-14 rounded-card flex items-center justify-center text-white text-xl font-bold flex-shrink-0"
                        style={{ background: org.primaryColor }}
                      >
                        {org.name[0]}
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="font-bold text-textPrimary">{org.name}</h3>
                        <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full font-bold">
                          شريك مؤسس
                        </span>
                      </div>
                      <p className="text-xs text-textSecondary">{org.city}، {org.region}</p>
                      <p className="text-xs text-textSecondary mt-0.5">
                        {org.totalEvents} فعالية | {org.totalAttendance.toLocaleString('ar-SA')} مشارك
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
