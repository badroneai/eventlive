import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import type { Certificate } from '@/types/attendance.types'
import { formatDateAr } from './dateUtils'

// ─── Download certificate as PDF from HTML element ───────

export async function downloadCertificatePDF(
  elementId: string,
  fileName: string,
): Promise<void> {
  const element = document.getElementById(elementId)
  if (!element) throw new Error('Certificate element not found')

  const canvas = await html2canvas(element, {
    scale: 3,
    useCORS: true,
    backgroundColor: '#ffffff',
  })

  const imgData = canvas.toDataURL('image/png')
  const pdf     = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
  const w       = pdf.internal.pageSize.getWidth()
  const h       = pdf.internal.pageSize.getHeight()

  pdf.addImage(imgData, 'PNG', 0, 0, w, h)
  pdf.save(`${fileName}.pdf`)
}

// ─── Generate certificate data URL for sharing ───────────

export async function getCertificateDataURL(elementId: string): Promise<string> {
  const element = document.getElementById(elementId)
  if (!element) throw new Error('Certificate element not found')

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
  })

  return canvas.toDataURL('image/png')
}

// ─── Share certificate (Web Share API) ───────────────────

export async function shareCertificate(cert: Certificate): Promise<boolean> {
  if (!navigator.share) return false

  try {
    await navigator.share({
      title: `شهادة حضور — ${cert.eventTitle}`,
      text:  `شهادة حضور ${cert.attendeeName} في فعالية ${cert.eventTitle}`,
      url:   `https://eventme.live/verify/${cert.verificationCode}`,
    })
    return true
  } catch {
    return false
  }
}

// ─── Copy verification link ───────────────────────────────

export async function copyVerificationLink(verificationCode: string): Promise<void> {
  const url = `https://eventme.live/verify/${verificationCode}`
  await navigator.clipboard.writeText(url)
}

// ─── Format certificate for display ─────────────────────

export function formatCertDate(isoDate: string): string {
  return formatDateAr(isoDate)
}
