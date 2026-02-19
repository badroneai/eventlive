export type SessionStatus = 'upcoming' | 'live' | 'ended';

export interface Session {
  id: string;
  eventId: string;
  title: string;
  description: string;
  speakerName: string;
  speakerTitle: string;
  speakerOrg?: string;
  speakerAvatar?: string;
  startTime: string; // ISO datetime string
  endTime: string;
  hall: string;
  day: number; // Day index starting from 1
  order: number; // Order within the day
  attendanceCount: number;
  status: SessionStatus;
  tags: string[];
}

export interface SessionCreateInput {
  title: string;
  description: string;
  speakerName: string;
  speakerTitle: string;
  speakerOrg?: string;
  startTime: string;
  endTime: string;
  hall: string;
  day: number;
  order: number;
  tags: string[];
}

export type SessionsByDay = Record<number, Session[]>;
