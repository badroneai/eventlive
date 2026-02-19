import { useState, useMemo } from 'react'
import { Search, Filter } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import EventCard from '@/components/event/EventCard'
import { usePublishedEvents } from '@/hooks/useEvent'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import EmptyState from '@/components/common/EmptyState'
import { getEventStatus } from '@/utils/dateUtils'

const REGIONS = ['الكل', 'القصيم', 'الرياض', 'مكة المكرمة', 'المدينة المنورة', 'الشرقية']
export default function Explore() {
  const [search,     setSearch]    = useState('')
  const [region,     setRegion]    = useState('الكل')
  const [timeFilter, setTimeFilter] = useState<'all' | 'live' | 'upcoming' | 'ended'>('all')

  const { data: events = [], isLoading } = usePublishedEvents()

  const filtered = useMemo(() => {
    return events.filter(event => {
      const q = search.toLowerCase()
      if (q && !event.title.includes(q) && !event.venueName.includes(q) && !event.venueCity.includes(q)) {
        return false
      }
      if (region !== 'الكل' && event.venueCity !== region && !event.venueName.includes(region)) {
        return false
      }
      if (timeFilter !== 'all') {
        const status = getEventStatus(event.startDate, event.endDate)
        if (timeFilter !== status) return false
      }
      return true
    })
  }, [events, search, region, timeFilter])

  const live     = filtered.filter(e => e.status === 'live')
  const upcoming = filtered.filter(e => e.status === 'published')
  const ended    = filtered.filter(e => e.status === 'ended')

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-10">
          <div className="container-base">
            <div className="max-w-2xl mx-auto text-center mb-6">
              <p className="text-primary font-semibold text-sm mb-2 uppercase tracking-wider">استكشف</p>
              <h1 className="text-3xl font-bold text-textPrimary mb-2">
                فعاليات المنطقة | بوابة الأحداث الرسمية
              </h1>
              <p className="text-textSecondary text-sm">
                تصفّح الفعاليات الحكومية والتعليمية الجارية والقادمة في المملكة العربية السعودية
              </p>
            </div>

            {/* Search bar */}
            <div className="max-w-xl mx-auto relative">
              <Search size={18} className="absolute top-1/2 -translate-y-1/2 right-3 text-textSecondary" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="ابحث عن فعالية، جهة، أو مدينة..."
                className="form-input pr-10"
              />
            </div>
          </div>
        </section>

        {/* Filters */}
        <div className="border-b border-border bg-surface sticky top-14 z-20">
          <div className="container-base py-3 flex items-center gap-3 overflow-x-auto">
            <Filter size={14} className="text-textSecondary flex-shrink-0" />

            {/* Time filter */}
            <div className="flex gap-1.5">
              {([['all', 'الكل'], ['live', 'جارية الآن 🔴'], ['upcoming', 'قادمة'], ['ended', 'منتهية']] as const).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => setTimeFilter(val)}
                  className={[
                    'px-3 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap flex-shrink-0',
                    timeFilter === val
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-textSecondary hover:bg-gray-200',
                  ].join(' ')}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="h-4 w-px bg-border" />

            {/* Region filter */}
            <div className="flex gap-1.5">
              {REGIONS.map(r => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={[
                    'px-3 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap flex-shrink-0',
                    region === r
                      ? 'bg-primary/10 text-primary border border-primary/20'
                      : 'text-textSecondary hover:bg-gray-100',
                  ].join(' ')}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container-base py-8">
          {isLoading ? (
            <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>
          ) : filtered.length === 0 ? (
            <EmptyState
              title="لا توجد فعاليات"
              description="جرّب تغيير الفلاتر أو البحث بكلمات مختلفة"
            />
          ) : (
            <div className="space-y-10">
              {/* Live */}
              {live.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-textPrimary mb-4 flex items-center gap-2">
                    <span className="live-dot" />
                    جارية الآن
                    <span className="text-sm font-normal text-textSecondary">({live.length})</span>
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {live.map(e => <EventCard key={e.id} event={e} />)}
                  </div>
                </div>
              )}

              {/* Upcoming */}
              {upcoming.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-textPrimary mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
                    قادمة هذا الأسبوع
                    <span className="text-sm font-normal text-textSecondary">({upcoming.length})</span>
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {upcoming.map(e => <EventCard key={e.id} event={e} />)}
                  </div>
                </div>
              )}

              {/* Ended */}
              {ended.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-textPrimary mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gray-400 inline-block" />
                    مؤرشفة مؤخراً
                    <span className="text-sm font-normal text-textSecondary">({ended.length})</span>
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {ended.map(e => <EventCard key={e.id} event={e} />)}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
