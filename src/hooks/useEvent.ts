import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getEventById,
  getEventsByOrg,
  getPublishedEvents,
  createEvent,
  updateEvent,
  publishEvent,
  deleteEvent,
  getSessionsByEvent,
  createSession,
  updateSession,
  deleteSession,
} from '@/services/eventService'
import type { EventCreateInput } from '@/types/event.types'
import type { SessionCreateInput } from '@/types/session.types'
import toast from 'react-hot-toast'

// ─── Public: all published events ────────────────────────

export function usePublishedEvents() {
  return useQuery({
    queryKey: ['events', 'published'],
    queryFn:  getPublishedEvents,
  })
}

// ─── Single event ────────────────────────────────────────

export function useEvent(id: string | undefined) {
  return useQuery({
    queryKey: ['events', id],
    queryFn:  () => getEventById(id!),
    enabled:  !!id,
  })
}

// ─── Events by org ────────────────────────────────────────

export function useOrgEvents(orgId: string | undefined) {
  return useQuery({
    queryKey: ['events', 'org', orgId],
    queryFn:  () => getEventsByOrg(orgId!),
    enabled:  !!orgId,
  })
}

// ─── Sessions ────────────────────────────────────────────

export function useEventSessions(eventId: string | undefined) {
  return useQuery({
    queryKey: ['sessions', eventId],
    queryFn:  () => getSessionsByEvent(eventId!),
    enabled:  !!eventId,
    refetchInterval: 30_000, // refresh every 30s for live status
  })
}

// ─── Mutations ────────────────────────────────────────────

export function useCreateEvent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: EventCreateInput) => createEvent(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['events'] })
      toast.success('تم إنشاء الفعالية بنجاح')
    },
    onError: () => toast.error('حدث خطأ أثناء إنشاء الفعالية'),
  })
}

export function useUpdateEvent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Parameters<typeof updateEvent>[1] }) =>
      updateEvent(id, data),
    onSuccess: (_d, { id }) => {
      qc.invalidateQueries({ queryKey: ['events', id] })
      qc.invalidateQueries({ queryKey: ['events'] })
      toast.success('تم حفظ التغييرات')
    },
    onError: () => toast.error('حدث خطأ أثناء الحفظ'),
  })
}

export function usePublishEvent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => publishEvent(id),
    onSuccess: (_d, id) => {
      qc.invalidateQueries({ queryKey: ['events', id] })
      qc.invalidateQueries({ queryKey: ['events'] })
      toast.success('تم نشر الفعالية بنجاح 🎉')
    },
    onError: () => toast.error('حدث خطأ أثناء النشر'),
  })
}

export function useDeleteEvent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteEvent(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['events'] })
      toast.success('تم حذف الفعالية')
    },
    onError: () => toast.error('حدث خطأ أثناء الحذف'),
  })
}

export function useCreateSession() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ eventId, input }: { eventId: string; input: SessionCreateInput }) =>
      createSession(eventId, input),
    onSuccess: (_d, { eventId }) => {
      qc.invalidateQueries({ queryKey: ['sessions', eventId] })
    },
    onError: () => toast.error('حدث خطأ أثناء إضافة الجلسة'),
  })
}

export function useUpdateSession() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ eventId, sessionId, data }: {
      eventId: string;
      sessionId: string;
      data: Parameters<typeof updateSession>[2];
    }) => updateSession(eventId, sessionId, data),
    onSuccess: (_d, { eventId }) => {
      qc.invalidateQueries({ queryKey: ['sessions', eventId] })
    },
  })
}

export function useDeleteSession() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ eventId, sessionId }: { eventId: string; sessionId: string }) =>
      deleteSession(eventId, sessionId),
    onSuccess: (_d, { eventId }) => {
      qc.invalidateQueries({ queryKey: ['sessions', eventId] })
      toast.success('تم حذف الجلسة')
    },
  })
}
