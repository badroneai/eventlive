import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  orderBy,
  serverTimestamp,
  increment,
  updateDoc,
  doc,
} from 'firebase/firestore'
import { db } from './firebase'
import type { AttendanceRecord, AttendanceFormData, Certificate, AttendanceStats } from '@/types/attendance.types'
import { mockAttendance } from '@/data/mockData'

const USE_MOCK = !import.meta.env.VITE_FIREBASE_API_KEY ||
  import.meta.env.VITE_FIREBASE_API_KEY === 'YOUR_API_KEY'

function generateVerificationCode(): string {
  return Math.random().toString(36).substring(2, 10).toUpperCase()
}

function generateSequentialNumber(): string {
  const prefix = 'EL'
  const year   = new Date().getFullYear()
  const num    = String(Math.floor(Math.random() * 9000) + 1000)
  return `${prefix}-${year}-${num}`
}

// ─── Register Attendance ─────────────────────────────────

export async function registerAttendance(
  sessionId: string,
  eventId: string,
  organizationId: string,
  formData: AttendanceFormData,
  geo?: { latitude: number; longitude: number; city?: string; region?: string },
): Promise<AttendanceRecord> {
  const verificationCode  = generateVerificationCode()
  const certificateId     = generateSequentialNumber()
  const now               = new Date().toISOString()

  const record: Omit<AttendanceRecord, 'id'> = {
    sessionId,
    eventId,
    organizationId,
    attendeeName:  formData.attendeeName,
    attendeeEmail: formData.attendeeEmail,
    attendeePhone: formData.attendeePhone,
    attendeeOrg:   formData.attendeeOrg,
    latitude:      geo?.latitude,
    longitude:     geo?.longitude,
    city:          geo?.city,
    region:        geo?.region,
    certificateId,
    registeredAt:  now,
    verificationCode,
  }

  if (USE_MOCK) {
    const id = `att-${Date.now()}`
    const full = { ...record, id }
    mockAttendance.push(full)
    return full
  }
  if (!db) throw new Error('Firebase not configured')

  const docRef = await addDoc(collection(db, 'attendance'), {
    ...record,
    registeredAt: serverTimestamp(),
  })

  // Increment session attendance count
  await updateDoc(doc(db, 'events', eventId, 'sessions', sessionId), {
    attendanceCount: increment(1),
  })

  return { ...record, id: docRef.id }
}

// ─── Get Attendance ──────────────────────────────────────

export async function getAttendanceBySession(sessionId: string): Promise<AttendanceRecord[]> {
  if (USE_MOCK) return mockAttendance.filter(a => a.sessionId === sessionId)
  if (!db) throw new Error('Firebase not configured')

  const q = query(
    collection(db, 'attendance'),
    where('sessionId', '==', sessionId),
    orderBy('registeredAt', 'desc'),
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as AttendanceRecord))
}

export async function getAttendanceByEvent(eventId: string): Promise<AttendanceRecord[]> {
  if (USE_MOCK) return mockAttendance.filter(a => a.eventId === eventId)
  if (!db) throw new Error('Firebase not configured')

  const q = query(
    collection(db, 'attendance'),
    where('eventId', '==', eventId),
    orderBy('registeredAt', 'desc'),
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as AttendanceRecord))
}

export async function getAttendanceCountBySession(sessionId: string): Promise<number> {
  if (USE_MOCK) return mockAttendance.filter(a => a.sessionId === sessionId).length
  if (!db) throw new Error('Firebase not configured')

  const q = query(collection(db, 'attendance'), where('sessionId', '==', sessionId))
  const snap = await getDocs(q)
  return snap.size
}

// ─── Check if already registered ─────────────────────────

export async function checkAlreadyRegistered(
  sessionId: string,
  email: string,
): Promise<boolean> {
  if (USE_MOCK) {
    return mockAttendance.some(
      a => a.sessionId === sessionId && a.attendeeEmail === email,
    )
  }
  if (!db) throw new Error('Firebase not configured')

  const q = query(
    collection(db, 'attendance'),
    where('sessionId', '==', sessionId),
    where('attendeeEmail', '==', email),
  )
  const snap = await getDocs(q)
  return !snap.empty
}

// ─── Stats ───────────────────────────────────────────────

export async function getAttendanceStats(eventId: string): Promise<AttendanceStats[]> {
  const records = await getAttendanceByEvent(eventId)

  const sessionMap: Record<string, AttendanceRecord[]> = {}
  records.forEach(r => {
    if (!sessionMap[r.sessionId]) sessionMap[r.sessionId] = []
    sessionMap[r.sessionId].push(r)
  })

  return Object.entries(sessionMap).map(([sessionId, recs]) => {
    const byRegion: Record<string, number> = {}
    const byOrg:    Record<string, number> = {}

    recs.forEach(r => {
      const region = r.region ?? 'غير محدد'
      const org    = r.attendeeOrg ?? 'غير محدد'
      byRegion[region] = (byRegion[region] ?? 0) + 1
      byOrg[org]       = (byOrg[org] ?? 0) + 1
    })

    // Timeline: group by hour
    const timeline: { time: string; count: number }[] = []
    const hourMap: Record<string, number> = {}
    recs.forEach(r => {
      const hour = r.registeredAt.substring(0, 13) + ':00'
      hourMap[hour] = (hourMap[hour] ?? 0) + 1
    })
    Object.entries(hourMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .forEach(([time, count]) => timeline.push({ time, count }))

    return {
      sessionId,
      totalCount: recs.length,
      byRegion,
      byOrganization: byOrg,
      timeline,
    }
  })
}

// ─── Certificate ─────────────────────────────────────────

export function buildCertificate(
  record: AttendanceRecord,
  eventTitle: string,
  sessionTitle: string,
  organizationName: string,
  organizationLogo?: string,
  eventDate?: string,
): Certificate {
  return {
    id:               record.id,
    attendanceId:     record.id,
    attendeeName:     record.attendeeName,
    eventTitle,
    sessionTitle,
    organizationName,
    organizationLogo,
    issuedAt:         record.registeredAt,
    verificationCode: record.verificationCode,
    sequentialNumber: record.certificateId,
    eventDate:        eventDate ?? record.registeredAt.substring(0, 10),
  }
}
