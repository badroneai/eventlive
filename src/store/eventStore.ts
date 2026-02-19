import { create } from 'zustand'
import type { Event } from '@/types/event.types'
import type { Session } from '@/types/session.types'

interface EventStoreState {
  events:        Event[]
  currentEvent:  Event | null
  sessions:      Session[]
  activeDay:     number
  uploading:     boolean
  setEvents:       (events: Event[]) => void
  setCurrentEvent: (event: Event | null) => void
  setSessions:     (sessions: Session[]) => void
  setActiveDay:    (day: number) => void
  setUploading:    (uploading: boolean) => void
  updateEvent:     (id: string, data: Partial<Event>) => void
  addSession:      (session: Session) => void
  removeSession:   (id: string) => void
  updateSession:   (id: string, data: Partial<Session>) => void
  reorderSessions: (sessions: Session[]) => void
  reset:           () => void
}

const initialState = {
  events:       [] as Event[],
  currentEvent: null,
  sessions:     [] as Session[],
  activeDay:    1,
  uploading:    false,
}

export const useEventStore = create<EventStoreState>((set) => ({
  ...initialState,

  setEvents:       (events)  => set({ events }),
  setCurrentEvent: (event)   => set({ currentEvent: event }),
  setSessions:     (sessions) => set({ sessions }),
  setActiveDay:    (day)     => set({ activeDay: day }),
  setUploading:    (uploading) => set({ uploading }),

  updateEvent: (id, data) =>
    set(state => ({
      events: state.events.map(e => e.id === id ? { ...e, ...data } : e),
      currentEvent:
        state.currentEvent?.id === id
          ? { ...state.currentEvent, ...data }
          : state.currentEvent,
    })),

  addSession: (session) =>
    set(state => ({ sessions: [...state.sessions, session] })),

  removeSession: (id) =>
    set(state => ({ sessions: state.sessions.filter(s => s.id !== id) })),

  updateSession: (id, data) =>
    set(state => ({
      sessions: state.sessions.map(s => s.id === id ? { ...s, ...data } : s),
    })),

  reorderSessions: (sessions) => set({ sessions }),

  reset: () => set(initialState),
}))
