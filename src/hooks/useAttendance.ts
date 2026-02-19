import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  registerAttendance,
  getAttendanceBySession,
  getAttendanceByEvent,
  getAttendanceCountBySession,
  checkAlreadyRegistered,
  getAttendanceStats,
  buildCertificate,
} from '@/services/attendanceService'
import type { AttendanceFormData } from '@/types/attendance.types'
import toast from 'react-hot-toast'

export function useAttendanceCount(sessionId: string) {
  return useQuery({
    queryKey: ['attendance-count', sessionId],
    queryFn:  () => getAttendanceCountBySession(sessionId),
    refetchInterval: 10_000, // live count every 10s
  })
}

export function useSessionAttendance(sessionId: string) {
  return useQuery({
    queryKey: ['attendance', 'session', sessionId],
    queryFn:  () => getAttendanceBySession(sessionId),
  })
}

export function useEventAttendance(eventId: string) {
  return useQuery({
    queryKey: ['attendance', 'event', eventId],
    queryFn:  () => getAttendanceByEvent(eventId),
  })
}

export function useAttendanceStats(eventId: string) {
  return useQuery({
    queryKey: ['attendance-stats', eventId],
    queryFn:  () => getAttendanceStats(eventId),
  })
}

export function useRegisterAttendance() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async ({
      sessionId,
      eventId,
      organizationId,
      formData,
      sessionTitle,
      eventTitle,
      organizationName,
      organizationLogo,
      eventDate,
    }: {
      sessionId: string
      eventId: string
      organizationId: string
      formData: AttendanceFormData
      sessionTitle: string
      eventTitle: string
      organizationName: string
      organizationLogo?: string
      eventDate?: string
    }) => {
      // Check already registered
      const alreadyRegistered = await checkAlreadyRegistered(sessionId, formData.attendeeEmail)
      if (alreadyRegistered) {
        throw new Error('ALREADY_REGISTERED')
      }

      // Get geolocation (optional)
      let geo: { latitude: number; longitude: number; city?: string; region?: string } | undefined
      try {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 })
        })
        geo = {
          latitude:  position.coords.latitude,
          longitude: position.coords.longitude,
        }
      } catch {
        // Geolocation declined — continue without it
      }

      const record = await registerAttendance(
        sessionId,
        eventId,
        organizationId,
        formData,
        geo,
      )

      const certificate = buildCertificate(
        record,
        eventTitle,
        sessionTitle,
        organizationName,
        organizationLogo,
        eventDate,
      )

      return { record, certificate }
    },

    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ['attendance-count', vars.sessionId] })
      qc.invalidateQueries({ queryKey: ['attendance', 'session', vars.sessionId] })
    },

    onError: (err: Error) => {
      if (err.message === 'ALREADY_REGISTERED') {
        toast.error('لقد سجّلت حضورك في هذه الجلسة مسبقاً')
      }
    },
  })
}
