import { useRef } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Download, Share2, CheckCircle } from 'lucide-react'
import type { Certificate } from '@/types/attendance.types'
import Button from '@/components/common/Button'
import { downloadCertificatePDF, shareCertificate } from '@/utils/certificateUtils'
import { formatDateAr } from '@/utils/dateUtils'
import toast from 'react-hot-toast'

interface CertificateCardProps {
  certificate: Certificate
}

export default function CertificateCard({ certificate }: CertificateCardProps) {
  const downloading = useRef(false)

  async function handleDownload() {
    if (downloading.current) return
    downloading.current = true
    try {
      toast.loading('جارٍ تحضير الشهادة...', { id: 'cert-download' })
      await downloadCertificatePDF('certificate-print', `شهادة_${certificate.attendeeName}`)
      toast.success('تم تنزيل الشهادة', { id: 'cert-download' })
    } catch {
      toast.error('حدث خطأ أثناء التنزيل', { id: 'cert-download' })
    } finally {
      downloading.current = false
    }
  }

  async function handleShare() {
    const shared = await shareCertificate(certificate)
    if (!shared) {
      await navigator.clipboard.writeText(`https://eventme.live/verify/${certificate.verificationCode}`)
      toast.success('تم نسخ رابط التحقق')
    }
  }

  const verifyUrl = `https://eventme.live/verify/${certificate.verificationCode}`

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Certificate design */}
      <div
        id="certificate-print"
        className="print-certificate w-full bg-white"
        style={{
          fontFamily: 'Cairo, sans-serif',
          direction: 'rtl',
          border: '3px solid #1B4F72',
          borderRadius: 12,
          overflow: 'hidden',
          maxWidth: 640,
          position: 'relative',
        }}
      >
        {/* Header bar */}
        <div style={{ background: '#1B4F72', padding: '18px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ color: 'white', fontSize: 20, fontWeight: 700 }}>شهادة حضور</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 2 }}>
                Certificate of Attendance
              </div>
            </div>
            {certificate.organizationLogo ? (
              <img src={certificate.organizationLogo} alt="" style={{ height: 48, objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
            ) : (
              <div style={{ color: 'white', fontSize: 14, fontWeight: 700, opacity: 0.8 }}>
                {certificate.organizationName}
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '24px', background: 'linear-gradient(135deg, #f8f9fa 0%, #fff 100%)' }}>
          <p style={{ color: '#6C757D', fontSize: 13, marginBottom: 4 }}>
            يُشهد بأن السيد / السيدة
          </p>
          <h2 style={{ color: '#1A1A2E', fontSize: 24, fontWeight: 800, margin: '4px 0 16px' }}>
            {certificate.attendeeName}
          </h2>

          <p style={{ color: '#6C757D', fontSize: 13, marginBottom: 4 }}>
            قد حضر/حضرت فعالية
          </p>
          <h3 style={{ color: '#1B4F72', fontSize: 16, fontWeight: 700, margin: '4px 0 8px', lineHeight: 1.5 }}>
            {certificate.eventTitle}
          </h3>

          <p style={{ color: '#6C757D', fontSize: 13, marginBottom: 4 }}>
            جلسة:
          </p>
          <p style={{ color: '#1A1A2E', fontSize: 14, fontWeight: 600, margin: '4px 0 16px' }}>
            {certificate.sessionTitle}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
            <div>
              <p style={{ color: '#6C757D', fontSize: 11, marginBottom: 4 }}>
                تاريخ الإصدار
              </p>
              <p style={{ color: '#1A1A2E', fontSize: 13, fontWeight: 600 }}>
                {formatDateAr(certificate.issuedAt)}
              </p>
              <p style={{ color: '#6C757D', fontSize: 11, marginTop: 8 }}>
                الرقم التسلسلي: {certificate.sequentialNumber}
              </p>
            </div>

            {/* QR Code */}
            <div style={{ textAlign: 'center' }}>
              <QRCodeSVG
                value={verifyUrl}
                size={72}
                fgColor="#1B4F72"
              />
              <p style={{ color: '#6C757D', fontSize: 9, marginTop: 4 }}>
                رمز التحقق
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ background: '#F8F9FA', padding: '10px 24px', borderTop: '1px solid #E9ECEF', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#6C757D', fontSize: 11 }}>
            {certificate.organizationName}
          </span>
          <span style={{ color: '#6C757D', fontSize: 10 }}>
            eventme.live
          </span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 w-full max-w-[640px]">
        <Button
          variant="primary"
          size="md"
          icon={<Download size={16} />}
          onClick={handleDownload}
          fullWidth
        >
          تحميل الشهادة PDF
        </Button>
        <Button
          variant="secondary"
          size="md"
          icon={<Share2 size={16} />}
          onClick={handleShare}
        >
          مشاركة
        </Button>
      </div>

      {/* Verification note */}
      <p className="text-xs text-textSecondary text-center max-w-sm">
        <CheckCircle size={11} className="inline ml-1 text-success" />
        رمز التحقق: <span className="font-mono font-bold text-textPrimary">{certificate.verificationCode}</span>
        {' '}— يمكن التحقق من الشهادة على eventme.live/verify
      </p>
    </div>
  )
}
