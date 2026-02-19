export interface AttendanceRecord {
  id: string;
  sessionId: string;
  eventId: string;
  organizationId: string;
  attendeeName: string;
  attendeeEmail: string;
  attendeePhone?: string;
  attendeeOrg: string;
  latitude?: number;
  longitude?: number;
  city?: string;
  region?: string;
  certificateId: string;
  registeredAt: string; // ISO datetime
  verificationCode: string;
}

export interface AttendanceFormData {
  attendeeName: string;
  attendeeEmail: string;
  attendeePhone?: string;
  attendeeOrg: string;
}

export interface Certificate {
  id: string;
  attendanceId: string;
  attendeeName: string;
  eventTitle: string;
  sessionTitle: string;
  organizationName: string;
  organizationLogo?: string;
  issuedAt: string;
  verificationCode: string;
  sequentialNumber: string;
  eventDate: string;
}

export interface AttendanceStats {
  sessionId: string;
  totalCount: number;
  byRegion: Record<string, number>;
  byOrganization: Record<string, number>;
  timeline: { time: string; count: number }[];
}
