import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import { mockEvents, mockSessions, mockOrganizations } from '@/data/mockData'
import EventCard from '@/components/event/EventCard'
import Button from '@/components/common/Button'

export default function LiveDemoEmbed() {
  // Pick the live event
  const liveEvent = mockEvents.find(e => e.status === 'live') ?? mockEvents[0]
  const relatedEvents = mockEvents.filter(e => e.id !== liveEvent.id).slice(0, 2)

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-background">
      <div className="container-base">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-textPrimary mb-3">
            شاهد المنصة في العمل
          </h2>
          <p className="text-textSecondary text-lg">
            هذا ما يراه الحضور فعلاً عند الدخول لصفحة فعاليتك
          </p>
        </div>

        {/* Featured event */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-8"
        >
          <div className="relative">
            {/* Browser frame */}
            <div className="bg-gray-200 rounded-t-xl p-2 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 bg-white rounded-lg px-3 py-1 text-xs text-textSecondary font-mono flex items-center gap-2">
                <span className="text-green-600">🔒</span>
                eventme.live/event/{liveEvent.id.substring(0, 16)}...
              </div>
            </div>

            {/* "Page" */}
            <div className="bg-surface border border-t-0 border-gray-200 rounded-b-xl overflow-hidden shadow-card-hover">
              <div
                className="h-1.5 w-full"
                style={{ background: liveEvent.primaryColor }}
              />
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="live-dot" />
                  <span className="text-xs font-bold text-live">جارية الآن</span>
                </div>
                <h3 className="font-bold text-textPrimary text-sm mb-1 line-clamp-2">
                  {liveEvent.title}
                </h3>
                <p className="text-xs text-textSecondary mb-3">
                  {mockOrganizations.find(o => o.id === liveEvent.organizationId)?.name}
                </p>

                {/* Mini sessions */}
                <div className="space-y-2">
                  {mockSessions
                    .filter(s => s.eventId === liveEvent.id)
                    .slice(0, 3)
                    .map(s => (
                      <div
                        key={s.id}
                        className={[
                          'flex items-center gap-2 rounded-card p-2 text-xs',
                          s.status === 'live'
                            ? 'bg-orange-50 border border-accent/20'
                            : 'bg-gray-50 border border-border',
                        ].join(' ')}
                      >
                        <div className={[
                          'w-1.5 h-1.5 rounded-full flex-shrink-0',
                          s.status === 'live' ? 'bg-accent' :
                          s.status === 'ended' ? 'bg-gray-300' : 'bg-blue-400',
                        ].join(' ')} />
                        <span className={[
                          'font-medium flex-1 truncate',
                          s.status === 'live' ? 'text-accent' : 'text-textPrimary',
                        ].join(' ')}>
                          {s.title}
                        </span>
                        {s.status !== 'ended' && (
                          <span className="text-primary text-[10px] font-bold bg-blue-50 px-1.5 py-0.5 rounded-full">
                            سجّل
                          </span>
                        )}
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="text-center mb-12">
          <Link to={`/event/${liveEvent.id}`} target="_blank">
            <Button
              variant="primary"
              iconEnd={<ExternalLink size={14} />}
            >
              افتح الصفحة الحية
            </Button>
          </Link>
        </div>

        {/* More events */}
        <h3 className="text-xl font-bold text-textPrimary mb-5 text-center">
          فعاليات أخرى على المنصة
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {relatedEvents.map(e => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </div>
    </section>
  )
}
