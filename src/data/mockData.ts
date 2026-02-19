import type { Event } from '@/types/event.types'
import type { Session } from '@/types/session.types'
import type { AttendanceRecord } from '@/types/attendance.types'
import type { Organization } from '@/types/organization.types'

// ─── Organizations ────────────────────────────────────────

export const mockOrganizations: Organization[] = [
  {
    id: 'org-qassim-univ',
    name: 'جامعة القصيم',
    nameEn: 'Qassim University',
    type: 'university',
    logo: 'https://upload.wikimedia.org/wikipedia/ar/thumb/0/0a/Qassim_University_logo.svg/200px-Qassim_University_logo.svg.png',
    primaryColor: '#1B4F72',
    website: 'https://qu.edu.sa',
    email: 'info@qu.edu.sa',
    phone: '+966163800000',
    city: 'بريدة',
    region: 'القصيم',
    adminName: 'أ.د. محمد بن عبدالله العمر',
    adminEmail: 'admin@qu.edu.sa',
    plan: 'institutional',
    planExpiresAt: '2025-12-31',
    totalEvents: 28,
    totalAttendance: 14320,
    isFoundingPartner: true,
    createdAt: '2024-01-15T08:00:00Z',
  },
  {
    id: 'org-amanah-qassim',
    name: 'أمانة منطقة القصيم',
    nameEn: 'Qassim Region Municipality',
    type: 'municipality',
    primaryColor: '#2E7D32',
    email: 'info@amanah-qassim.gov.sa',
    phone: '+966163600000',
    city: 'بريدة',
    region: 'القصيم',
    adminName: 'م. فهد بن سالم الرشيدي',
    adminEmail: 'fhd@amanah-qassim.gov.sa',
    plan: 'institutional',
    planExpiresAt: '2025-12-31',
    totalEvents: 15,
    totalAttendance: 8750,
    isFoundingPartner: true,
    createdAt: '2024-02-01T08:00:00Z',
  },
  {
    id: 'org-kfh',
    name: 'مستشفى الملك فهد التعليمي',
    nameEn: "King Fahd Teaching Hospital",
    type: 'hospital',
    primaryColor: '#1565C0',
    email: 'info@kfth.med.sa',
    phone: '+966163700000',
    city: 'بريدة',
    region: 'القصيم',
    adminName: 'د. سارة بنت علي القحطاني',
    adminEmail: 'sara@kfth.med.sa',
    plan: 'free',
    totalEvents: 6,
    totalAttendance: 1950,
    isFoundingPartner: false,
    createdAt: '2024-03-10T08:00:00Z',
  },
]

// ─── Helper: build datetime from today ───────────────────

function today(offsetDays: number, hours: number, minutes = 0): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  d.setHours(hours, minutes, 0, 0)
  return d.toISOString()
}

// ─── Events ───────────────────────────────────────────────

export const mockEvents: Event[] = [
  {
    id: 'event-tech-forum-2024',
    organizationId: 'org-qassim-univ',
    title: 'ملتقى التقنية والابتكار في التعليم العالي ٢٠٢٤',
    description:
      'ملتقى سنوي يجمع خبراء التقنية والتعليم لاستعراض أحدث الحلول الرقمية وتطبيقات الذكاء الاصطناعي في مؤسسات التعليم العالي بالمملكة العربية السعودية.',
    type: 'conference',
    status: 'live',
    startDate: today(0, 8),
    endDate: today(1, 17),
    venueName: 'قاعة الملك عبدالعزيز للمؤتمرات',
    venueCity: 'بريدة',
    primaryColor: '#1B4F72',
    totalSessions: 6,
    totalAttendance: 347,
    isPublic: true,
    createdAt: '2024-11-01T08:00:00Z',
    updatedAt: '2024-11-15T10:00:00Z',
    publishedAt: '2024-11-10T08:00:00Z',
    tags: ['تقنية', 'تعليم', 'ذكاء اصطناعي'],
  },
  {
    id: 'event-health-summit',
    organizationId: 'org-kfh',
    title: 'القمة الطبية السنوية للرعاية الصحية الأولية',
    description:
      'قمة طبية تستعرض أحدث الممارسات في الرعاية الصحية الأولية وتطوير كفاءات الكوادر الطبية.',
    type: 'conference',
    status: 'published',
    startDate: today(3, 9),
    endDate: today(3, 17),
    venueName: 'مركز المؤتمرات الطبية',
    venueCity: 'بريدة',
    primaryColor: '#1565C0',
    totalSessions: 4,
    totalAttendance: 0,
    isPublic: true,
    createdAt: '2024-11-05T08:00:00Z',
    updatedAt: '2024-11-12T10:00:00Z',
    publishedAt: '2024-11-12T08:00:00Z',
    tags: ['طب', 'رعاية صحية'],
  },
  {
    id: 'event-city-forum',
    organizationId: 'org-amanah-qassim',
    title: 'منتدى التطوير الحضري لمدينة بريدة ١٤٤٦',
    description:
      'منتدى يناقش خطط التطوير الحضري وتحديث البنية التحتية لمدينة بريدة ضمن مستهدفات رؤية ٢٠٣٠.',
    type: 'seminar',
    status: 'ended',
    startDate: today(-7, 9),
    endDate: today(-7, 16),
    venueName: 'قاعة اجتماعات الأمانة الكبرى',
    venueCity: 'بريدة',
    primaryColor: '#2E7D32',
    totalSessions: 5,
    totalAttendance: 412,
    isPublic: true,
    createdAt: '2024-10-20T08:00:00Z',
    updatedAt: today(-7, 17),
    publishedAt: '2024-10-25T08:00:00Z',
    tags: ['تطوير حضري', 'رؤية 2030'],
  },
  {
    id: 'event-graduation-2024',
    organizationId: 'org-qassim-univ',
    title: 'حفل تخريج دفعة الأمل — كلية الحاسب وتقنية المعلومات',
    description:
      'احتفال تخريج طلاب وطالبات دفعة ١٤٤٦ من كلية الحاسب وتقنية المعلومات بجامعة القصيم.',
    type: 'graduation',
    status: 'published',
    startDate: today(10, 17),
    endDate: today(10, 21),
    venueName: 'القاعة الكبرى — مدينة الملك عبدالعزيز الرياضية',
    venueCity: 'بريدة',
    primaryColor: '#1B4F72',
    totalSessions: 3,
    totalAttendance: 0,
    isPublic: true,
    createdAt: '2024-11-01T08:00:00Z',
    updatedAt: '2024-11-10T08:00:00Z',
    publishedAt: '2024-11-10T08:00:00Z',
    tags: ['تخريج', 'جامعة القصيم'],
  },
  {
    id: 'event-ai-workshop',
    organizationId: 'org-qassim-univ',
    title: 'ورشة الذكاء الاصطناعي التطبيقي للباحثين',
    description:
      'ورشة عمل متخصصة لتطبيقات الذكاء الاصطناعي في البحث العلمي، تستهدف أعضاء هيئة التدريس وطلاب الدراسات العليا.',
    type: 'workshop',
    status: 'draft',
    startDate: today(15, 8),
    endDate: today(15, 16),
    venueName: 'معمل الحوسبة المتقدمة — مبنى C12',
    venueCity: 'بريدة',
    primaryColor: '#6A1B9A',
    totalSessions: 0,
    totalAttendance: 0,
    isPublic: false,
    createdAt: '2024-11-14T08:00:00Z',
    updatedAt: '2024-11-14T08:00:00Z',
    tags: ['ذكاء اصطناعي', 'بحث علمي'],
  },
]

// ─── Sessions ─────────────────────────────────────────────

export const mockSessions: Session[] = [
  // ── Tech Forum (live today) ────────────────────────────
  {
    id: 'session-tf-1',
    eventId: 'event-tech-forum-2024',
    title: 'الجلسة الافتتاحية — التقنية في خدمة التعليم العالي',
    description: 'كلمة الافتتاح وتقديم رؤية الملتقى ومستهدفاته لهذا العام.',
    speakerName: 'معالي الأستاذ الدكتور خالد بن عبدالرحمن الهزاع',
    speakerTitle: 'رئيس جامعة القصيم',
    speakerOrg: 'جامعة القصيم',
    startTime: today(0, 8, 30),
    endTime: today(0, 9, 15),
    hall: 'القاعة الرئيسية',
    day: 1,
    order: 1,
    attendanceCount: 312,
    status: 'ended',
    tags: ['افتتاحية'],
  },
  {
    id: 'session-tf-2',
    eventId: 'event-tech-forum-2024',
    title: 'الذكاء الاصطناعي التوليدي وتحوّل تجربة التعلم',
    description:
      'استعراض تطبيقات الذكاء الاصطناعي التوليدي في تصميم المناهج وتجربة الطالب، مع نماذج حية من جامعات رائدة.',
    speakerName: 'أ.د. نورة بنت سعد المطيري',
    speakerTitle: 'أستاذة تقنيات التعليم',
    speakerOrg: 'جامعة الملك سعود',
    startTime: today(0, 9, 30),
    endTime: today(0, 11, 0),
    hall: 'القاعة الرئيسية',
    day: 1,
    order: 2,
    attendanceCount: 287,
    status: 'ended',
    tags: ['ذكاء اصطناعي', 'تعلم'],
  },
  {
    id: 'session-tf-3',
    eventId: 'event-tech-forum-2024',
    title: 'استراحة — جلسة التواصل والعروض التقنية',
    description: 'فرصة للتواصل مع العارضين واستعراض الحلول التقنية.',
    speakerName: '——',
    speakerTitle: '',
    speakerOrg: '',
    startTime: today(0, 11, 0),
    endTime: today(0, 11, 30),
    hall: 'ردهة المعرض',
    day: 1,
    order: 3,
    attendanceCount: 0,
    status: 'ended',
    tags: ['استراحة'],
  },
  {
    id: 'session-tf-4',
    eventId: 'event-tech-forum-2024',
    title: 'منصات إدارة التعلم: تجارب محلية وقياسات الأثر',
    description:
      'عرض لتجارب جامعات سعودية في تطبيق منصات LMS وقياس الأثر على نتائج الطلاب ومؤشرات الجودة.',
    speakerName: 'د. عبدالعزيز بن محمد الدوسري',
    speakerTitle: 'مدير مركز التعلم الإلكتروني',
    speakerOrg: 'جامعة القصيم',
    startTime: today(0, 11, 30),
    endTime: today(0, 13, 0),
    hall: 'القاعة الرئيسية',
    day: 1,
    order: 4,
    attendanceCount: 245,
    status: 'live',
    tags: ['LMS', 'تعلم إلكتروني'],
  },
  {
    id: 'session-tf-5',
    eventId: 'event-tech-forum-2024',
    title: 'صلاة الظهر واستراحة الغداء',
    description: '',
    speakerName: '',
    speakerTitle: '',
    startTime: today(0, 13, 0),
    endTime: today(0, 14, 15),
    hall: '',
    day: 1,
    order: 5,
    attendanceCount: 0,
    status: 'upcoming',
    tags: [],
  },
  {
    id: 'session-tf-6',
    eventId: 'event-tech-forum-2024',
    title: 'ورشة تطبيقية: بناء تجارب تعلم بالذكاء الاصطناعي',
    description:
      'ورشة تطبيقية يصمم فيها المشاركون نماذج أولية لتجارب تعلم مدعومة بالذكاء الاصطناعي.',
    speakerName: 'أ. فيصل بن عمر العريفي',
    speakerTitle: 'مستشار التحول الرقمي',
    speakerOrg: 'شركة بيانات',
    startTime: today(0, 14, 15),
    endTime: today(0, 16, 0),
    hall: 'قاعة الورش — الطابق الثاني',
    day: 1,
    order: 6,
    attendanceCount: 0,
    status: 'upcoming',
    tags: ['ورشة', 'تطبيقي'],
  },

  // ── Health Summit ─────────────────────────────────────
  {
    id: 'session-hs-1',
    eventId: 'event-health-summit',
    title: 'الجلسة الافتتاحية — واقع الرعاية الأولية في المنطقة',
    description: 'مراجعة شاملة لمستوى تطور الرعاية الصحية الأولية في منطقة القصيم.',
    speakerName: 'د. عبدالله بن ناصر الشمري',
    speakerTitle: 'مدير عام صحة القصيم',
    speakerOrg: 'وزارة الصحة',
    startTime: today(3, 9, 0),
    endTime: today(3, 10, 30),
    hall: 'قاعة ابن سينا',
    day: 1,
    order: 1,
    attendanceCount: 0,
    status: 'upcoming',
    tags: ['رعاية صحية'],
  },
  {
    id: 'session-hs-2',
    eventId: 'event-health-summit',
    title: 'الذكاء الاصطناعي في التشخيص المبكر للأمراض المزمنة',
    description: 'استعراض حالات تطبيق الذكاء الاصطناعي في كشف السكري وأمراض القلب.',
    speakerName: 'د. ريم بنت سلطان القحطاني',
    speakerTitle: 'استشارية طب الأسرة والمجتمع',
    speakerOrg: 'مستشفى الملك فهد التعليمي',
    startTime: today(3, 11, 0),
    endTime: today(3, 12, 30),
    hall: 'قاعة ابن سينا',
    day: 1,
    order: 2,
    attendanceCount: 0,
    status: 'upcoming',
    tags: ['ذكاء اصطناعي', 'تشخيص'],
  },

  // ── City Forum (ended) ────────────────────────────────
  {
    id: 'session-cf-1',
    eventId: 'event-city-forum',
    title: 'مستهدفات التطوير الحضري في بريدة ٢٠٣٠',
    description: 'عرض الخطط الاستراتيجية لتطوير مدينة بريدة ضمن رؤية ٢٠٣٠.',
    speakerName: 'م. سعود بن فهد العتيبي',
    speakerTitle: 'أمين منطقة القصيم',
    speakerOrg: 'أمانة منطقة القصيم',
    startTime: today(-7, 9, 0),
    endTime: today(-7, 10, 30),
    hall: 'القاعة الرئيسية',
    day: 1,
    order: 1,
    attendanceCount: 178,
    status: 'ended',
    tags: ['تطوير حضري'],
  },
  {
    id: 'session-cf-2',
    eventId: 'event-city-forum',
    title: 'مشاريع تحديث البنية التحتية — الجدول الزمني والمنجزات',
    description: 'عرض تقدم مشاريع تحديث الطرق والمرافق والمناطق الحضرية.',
    speakerName: 'م. هنادي بنت عبدالكريم الرشيد',
    speakerTitle: 'مديرة إدارة المشاريع',
    speakerOrg: 'أمانة منطقة القصيم',
    startTime: today(-7, 11, 0),
    endTime: today(-7, 12, 30),
    hall: 'القاعة الرئيسية',
    day: 1,
    order: 2,
    attendanceCount: 156,
    status: 'ended',
    tags: ['بنية تحتية'],
  },
  {
    id: 'session-cf-3',
    eventId: 'event-city-forum',
    title: 'المدن الذكية: نحو بريدة رقمية',
    description: 'رؤية تقنية لتطوير بريدة إلى مدينة ذكية متكاملة.',
    speakerName: 'د. محمد بن يوسف الزهراني',
    speakerTitle: 'مستشار التحول الرقمي',
    speakerOrg: 'هيئة الحكومة الرقمية',
    startTime: today(-7, 14, 0),
    endTime: today(-7, 15, 30),
    hall: 'القاعة الرئيسية',
    day: 1,
    order: 3,
    attendanceCount: 198,
    status: 'ended',
    tags: ['مدن ذكية', 'رقمنة'],
  },
]

// ─── Regions for mock attendance ─────────────────────────

const REGIONS  = ['القصيم', 'الرياض', 'المدينة المنورة', 'مكة المكرمة', 'الشرقية', 'حائل', 'القصيم']
const ORGS     = [
  'جامعة القصيم',
  'جامعة الملك سعود',
  'وزارة التعليم',
  'وزارة الصحة',
  'أمانة القصيم',
  'شركة أرامكو السعودية',
  'مستشفى الملك فهد التعليمي',
  'هيئة الهلال الأحمر السعودي',
]
const FIRST_NAMES = ['محمد', 'عبدالله', 'فهد', 'سالم', 'خالد', 'عمر', 'أحمد', 'نورة', 'هند', 'ريم', 'سارة', 'منيرة']
const LAST_NAMES  = ['العتيبي', 'الشمري', 'القحطاني', 'الرشيدي', 'العمر', 'الدوسري', 'المطيري', 'الزهراني', 'الحربي', 'الغامدي']

function rnd<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)] }
function rndInt(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min }

// Generate 200 attendance records across past sessions
export const mockAttendance: AttendanceRecord[] = (() => {
  const records: AttendanceRecord[] = []
  const sessionIds = ['session-tf-1', 'session-tf-2', 'session-tf-4', 'session-cf-1', 'session-cf-2', 'session-cf-3']

  sessionIds.forEach(sessionId => {
    const eventId = sessionId.startsWith('session-tf') ? 'event-tech-forum-2024' : 'event-city-forum'
    const count   = rndInt(25, 55)
    for (let i = 0; i < count; i++) {
      const firstName = rnd(FIRST_NAMES)
      const lastName  = rnd(LAST_NAMES)
      const name      = `${firstName} بن عبدالرحمن ${lastName}`
      const seq       = String(records.length + 1).padStart(4, '0')
      records.push({
        id:               `att-${sessionId}-${i}`,
        sessionId,
        eventId,
        organizationId:   eventId === 'event-tech-forum-2024' ? 'org-qassim-univ' : 'org-amanah-qassim',
        attendeeName:     name,
        attendeeEmail:    `${firstName.toLowerCase()}${i}@example.sa`,
        attendeeOrg:      rnd(ORGS),
        region:           rnd(REGIONS),
        city:             rnd(['بريدة', 'عنيزة', 'الرياض', 'جدة', 'الدمام']),
        certificateId:    `EL-2024-${seq}`,
        registeredAt:     new Date(Date.now() - rndInt(0, 3_600_000)).toISOString(),
        verificationCode: Math.random().toString(36).substring(2, 10).toUpperCase(),
      })
    }
  })
  return records
})()

// ─── Platform-wide stats (for landing page counter) ──────

export const platformStats = {
  totalEvents:        mockEvents.length + 142,
  totalOrganizations: mockOrganizations.length + 31,
  totalAttendance:    mockAttendance.length + 18_234,
}

// ─── Testimonials ─────────────────────────────────────────

export const mockTestimonials = [
  {
    id: '1',
    name: 'أ.د. خالد بن ناصر العمر',
    title: 'وكيل شؤون الطلاب',
    organization: 'جامعة القصيم',
    content:
      'غيّرت EventLive طريقة إدارتنا للفعاليات الجامعية. أصبح بمقدورنا تتبع الحضور وإصدار الشهادات لآلاف الطلاب تلقائياً خلال دقائق.',
    rating: 5,
  },
  {
    id: '2',
    name: 'أ. هنادي بنت سعود الرشيد',
    title: 'مديرة الشؤون التنظيمية',
    organization: 'أمانة منطقة القصيم',
    content:
      'منصة احترافية تُقدّم تجربة رقمية راقية تليق بفعالياتنا الحكومية. أرشيف الفعاليات وتقارير الحضور وفّرت علينا أيام من العمل الورقي.',
    rating: 5,
  },
  {
    id: '3',
    name: 'د. عبدالله بن محمد الشمري',
    title: 'مدير عام الخدمات الصحية',
    organization: 'مستشفى الملك فهد التعليمي',
    content:
      'الشهادات الرقمية بالـ QR Code حلّت مشكلة متابعة ساعات التدريب المعتمدة لكادرنا الطبي. ننصح بها لكل مستشفى يهتم بالتطوير المهني.',
    rating: 5,
  },
]
