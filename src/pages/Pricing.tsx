import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PricingCards from '@/components/landing/PricingCards'
import { HelpCircle } from 'lucide-react'

const FAQ = [
  {
    q: 'هل يمكنني تجربة المنصة قبل الاشتراك؟',
    a: 'نعم، الخطة المجانية تتيح لك إنشاء فعالية كاملة وتجربة جميع الوظائف الأساسية بدون أي التزام.',
  },
  {
    q: 'ما طرق الدفع المقبولة؟',
    a: 'نقبل التحويل البنكي والفاتورة الرسمية. جميع الأسعار شاملة ضريبة القيمة المضافة.',
  },
  {
    q: 'هل يمكن التغيير بين الخطط؟',
    a: 'نعم، يمكنك الترقية في أي وقت. الفارق المالي يُحسب بشكل تناسبي لبقية المدة.',
  },
  {
    q: 'هل البيانات محمية وتبقى ملكية جهتنا؟',
    a: 'نعم تماماً. جميع بيانات فعالياتك وحضورك ملكية حصرية لجهتك، ويمكن تصديرها في أي وقت.',
  },
  {
    q: 'ماذا يحدث عند انتهاء الاشتراك؟',
    a: 'بيانات فعالياتك الماضية تبقى محفوظة. لا يمكنك إضافة فعاليات جديدة حتى التجديد.',
  },
]

export default function Pricing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-14">
          <div className="container-base text-center">
            <p className="text-primary font-semibold text-sm mb-3 uppercase tracking-wider">الأسعار</p>
            <h1 className="text-4xl font-bold text-textPrimary mb-4">
              خطط واضحة لكل مرحلة
            </h1>
            <p className="text-textSecondary text-lg max-w-xl mx-auto">
              ابدأ مجاناً — وطوّر اشتراكك عندما تنمو احتياجاتك
            </p>
          </div>
        </section>

        {/* Cards */}
        <section className="py-14 bg-white">
          <div className="container-base">
            <PricingCards compact />
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 bg-background">
          <div className="container-base max-w-2xl">
            <h2 className="text-2xl font-bold text-textPrimary mb-8 text-center flex items-center justify-center gap-2">
              <HelpCircle size={22} className="text-primary" />
              أسئلة شائعة
            </h2>
            <div className="space-y-4">
              {FAQ.map((item, i) => (
                <div key={i} className="bg-surface rounded-card-lg border border-border p-5">
                  <h3 className="font-bold text-textPrimary mb-2 text-sm">{item.q}</h3>
                  <p className="text-textSecondary text-sm leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
