export type EventStatus = 'draft' | 'published' | 'live' | 'ended' | 'archived';
export type EventType = 'conference' | 'ceremony' | 'workshop' | 'seminar' | 'graduation' | 'other';

export interface Event {
  id: string;
  organizationId: string;
  title: string;
  description: string;
  type: EventType;
  status: EventStatus;
  startDate: string; // ISO date string
  endDate: string;
  venueName: string;
  venueCity: string;
  coverImage?: string;
  primaryColor: string;
  totalSessions: number;
  totalAttendance: number;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  tags: string[];
}

export interface EventCreateInput {
  title: string;
  description: string;
  type: EventType;
  startDate: string;
  endDate: string;
  venueName: string;
  venueCity: string;
  primaryColor: string;
  organizationId: string;
  isPublic: boolean;
  tags: string[];
}
