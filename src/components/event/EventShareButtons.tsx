import { useState } from 'react'
import { Share2, Copy, Check, Calendar, MessageCircle, Twitter } from 'lucide-react'
import toast from 'react-hot-toast'
import type { Event } from '@/types/event.types'

interface EventShareButtonsProps {
  event: Event
}

export default function EventShareButtons({ event }: EventShareButtonsProps) {
  const [copied, setCopied] = useState(false)

  const url     = `${window.location.origin}/event/${event.id}`
  const title   = event.title
  const message = `${title}\n${url}`

  async function handleCopy() {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    toast.success('تم نسخ الرابط')
    setTimeout(() => setCopied(false), 2000)
  }

  function handleWhatsApp() {
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank')
  }

  function handleTwitter() {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`, '_blank')
  }

  function handleAddToCalendar() {
    const start  = event.startDate.replace(/[-:]/g, '').replace('.000Z', 'Z').substring(0, 15) + 'Z'
    const end    = event.endDate.replace(/[-:]/g, '').replace('.000Z', 'Z').substring(0, 15) + 'Z'
    const gcUrl  = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&details=${encodeURIComponent(url)}&location=${encodeURIComponent(event.venueName + '، ' + event.venueCity)}`
    window.open(gcUrl, '_blank')
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-sm text-textSecondary font-medium flex items-center gap-1.5">
        <Share2 size={14} />
        شارك:
      </span>

      <button
        onClick={handleCopy}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-border hover:bg-gray-50 transition-colors text-textSecondary"
      >
        {copied ? <Check size={12} className="text-success" /> : <Copy size={12} />}
        {copied ? 'تم النسخ' : 'نسخ الرابط'}
      </button>

      <button
        onClick={handleWhatsApp}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-green-200 bg-green-50 hover:bg-green-100 transition-colors text-green-700"
      >
        <MessageCircle size={12} />
        واتساب
      </button>

      <button
        onClick={handleTwitter}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors text-gray-700"
      >
        <Twitter size={12} />
        X
      </button>

      <button
        onClick={handleAddToCalendar}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-blue-200 bg-blue-50 hover:bg-blue-100 transition-colors text-blue-700"
      >
        <Calendar size={12} />
        إضافة للتقويم
      </button>
    </div>
  )
}
