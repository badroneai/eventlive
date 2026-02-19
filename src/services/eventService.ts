import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { db, storage } from './firebase'
import type { Event, EventCreateInput } from '@/types/event.types'
import type { Session, SessionCreateInput } from '@/types/session.types'
import { mockEvents, mockSessions } from '@/data/mockData'

const USE_MOCK = !import.meta.env.VITE_FIREBASE_API_KEY ||
  import.meta.env.VITE_FIREBASE_API_KEY === 'YOUR_API_KEY'

// ─── Events ──────────────────────────────────────────────

export async function getPublishedEvents(): Promise<Event[]> {
  if (USE_MOCK) return mockEvents.filter(e => e.status !== 'draft')
  if (!db) throw new Error('Firebase not configured')

  const q = query(
    collection(db, 'events'),
    where('status', 'in', ['published', 'live', 'ended']),
    where('isPublic', '==', true),
    orderBy('startDate', 'desc'),
    limit(50),
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Event))
}

export async function getEventById(id: string): Promise<Event | null> {
  if (USE_MOCK) return mockEvents.find(e => e.id === id) ?? null
  if (!db) throw new Error('Firebase not configured')

  const docRef = doc(db, 'events', id)
  const snap = await getDoc(docRef)
  if (!snap.exists()) return null
  return { id: snap.id, ...snap.data() } as Event
}

export async function getEventsByOrg(orgId: string): Promise<Event[]> {
  if (USE_MOCK) return mockEvents.filter(e => e.organizationId === orgId)
  if (!db) throw new Error('Firebase not configured')

  const q = query(
    collection(db, 'events'),
    where('organizationId', '==', orgId),
    orderBy('startDate', 'desc'),
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Event))
}

export async function createEvent(input: EventCreateInput): Promise<string> {
  if (USE_MOCK) {
    const id = `mock-${Date.now()}`
    mockEvents.push({ ...input, id, status: 'draft', totalSessions: 0, totalAttendance: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), tags: input.tags })
    return id
  }
  if (!db) throw new Error('Firebase not configured')

  const docRef = await addDoc(collection(db, 'events'), {
    ...input,
    status: 'draft',
    totalSessions: 0,
    totalAttendance: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return docRef.id
}

export async function updateEvent(id: string, data: Partial<Event>): Promise<void> {
  if (USE_MOCK) {
    const idx = mockEvents.findIndex(e => e.id === id)
    if (idx !== -1) mockEvents[idx] = { ...mockEvents[idx], ...data, updatedAt: new Date().toISOString() }
    return
  }
  if (!db) throw new Error('Firebase not configured')
  await updateDoc(doc(db, 'events', id), { ...data, updatedAt: serverTimestamp() })
}

export async function publishEvent(id: string): Promise<void> {
  await updateEvent(id, { status: 'published', publishedAt: new Date().toISOString() })
}

export async function deleteEvent(id: string): Promise<void> {
  if (USE_MOCK) {
    const idx = mockEvents.findIndex(e => e.id === id)
    if (idx !== -1) mockEvents.splice(idx, 1)
    return
  }
  if (!db) throw new Error('Firebase not configured')
  await deleteDoc(doc(db, 'events', id))
}

export async function uploadEventDocument(
  eventId: string,
  file: File,
): Promise<string> {
  if (USE_MOCK) return URL.createObjectURL(file)
  if (!storage) throw new Error('Firebase not configured')

  const storageRef = ref(storage, `events/${eventId}/documents/${file.name}`)
  await uploadBytes(storageRef, file)
  return getDownloadURL(storageRef)
}

export async function uploadOrgLogo(orgId: string, file: File): Promise<string> {
  if (USE_MOCK) return URL.createObjectURL(file)
  if (!storage) throw new Error('Firebase not configured')

  const storageRef = ref(storage, `organizations/${orgId}/logo`)
  await uploadBytes(storageRef, file)
  return getDownloadURL(storageRef)
}

// ─── Sessions ────────────────────────────────────────────

export async function getSessionsByEvent(eventId: string): Promise<Session[]> {
  if (USE_MOCK) return mockSessions.filter(s => s.eventId === eventId)
  if (!db) throw new Error('Firebase not configured')

  const q = query(
    collection(db, 'events', eventId, 'sessions'),
    orderBy('day'),
    orderBy('order'),
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Session))
}

export async function createSession(
  eventId: string,
  input: SessionCreateInput,
): Promise<string> {
  if (USE_MOCK) {
    const id = `session-mock-${Date.now()}`
    mockSessions.push({ ...input, id, eventId, attendanceCount: 0, status: 'upcoming', tags: input.tags ?? [] })
    return id
  }
  if (!db) throw new Error('Firebase not configured')

  const docRef = await addDoc(collection(db, 'events', eventId, 'sessions'), {
    ...input,
    eventId,
    attendanceCount: 0,
    status: 'upcoming',
    createdAt: serverTimestamp(),
  })
  return docRef.id
}

export async function updateSession(
  eventId: string,
  sessionId: string,
  data: Partial<Session>,
): Promise<void> {
  if (USE_MOCK) {
    const idx = mockSessions.findIndex(s => s.id === sessionId)
    if (idx !== -1) mockSessions[idx] = { ...mockSessions[idx], ...data }
    return
  }
  if (!db) throw new Error('Firebase not configured')
  await updateDoc(doc(db, 'events', eventId, 'sessions', sessionId), data)
}

export async function deleteSession(eventId: string, sessionId: string): Promise<void> {
  if (USE_MOCK) {
    const idx = mockSessions.findIndex(s => s.id === sessionId)
    if (idx !== -1) mockSessions.splice(idx, 1)
    return
  }
  if (!db) throw new Error('Firebase not configured')
  await deleteDoc(doc(db, 'events', eventId, 'sessions', sessionId))
}

// ─── Live Status Update ───────────────────────────────────

export async function syncEventStatuses(): Promise<void> {
  if (USE_MOCK) {
    const now = new Date()
    mockEvents.forEach(event => {
      const start = new Date(event.startDate)
      const end   = new Date(event.endDate)
      if (now >= start && now <= end) event.status = 'live'
      else if (now > end) event.status = 'ended'
      else if (event.status !== 'draft') event.status = 'published'
    })
    mockSessions.forEach(session => {
      const start = new Date(session.startTime)
      const end   = new Date(session.endTime)
      const now2  = new Date()
      if (now2 >= start && now2 <= end) session.status = 'live'
      else if (now2 > end) session.status = 'ended'
      else session.status = 'upcoming'
    })
    return
  }
  // In production, this would be a Cloud Function
}
