import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/landing/HeroSection'
import HowItWorks from '@/components/landing/HowItWorks'
import LiveDemoEmbed from '@/components/landing/LiveDemoEmbed'
import Testimonials from '@/components/landing/Testimonials'
import PricingCards from '@/components/landing/PricingCards'
import { Link } from 'react-router-dom'
import Button from '@/components/common/Button'
import { ArrowLeft } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <HowItWorks />
        <LiveDemoEmbed />
        <Testimonials />
        <PricingCards />

        {/* Final CTA section */}
        <section className="bg-primary py-16">
          <div className="container-base text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              جاهز لتحويل فعاليتك القادمة؟
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              انضم إلى أكثر من ٣٤ جهة حكومية وتعليمية تثق بـ EventLive لإدارة فعالياتها رقمياً
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link to="/register">
                <Button
                  variant="accent"
                  size="lg"
                  iconEnd={<ArrowLeft size={18} className="rtl-flip" />}
                >
                  ابدأ مجاناً
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="secondary"
                  size="lg"
                  className="border-white/40 text-white hover:bg-white hover:text-primary"
                >
                  اطلب عرضاً مباشراً
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
