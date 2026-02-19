export type OrgType =
  | 'university'
  | 'ministry'
  | 'municipality'
  | 'hospital'
  | 'school'
  | 'government_entity'
  | 'other';

export type SubscriptionPlan = 'free' | 'institutional' | 'ministry';

export interface Organization {
  id: string;
  name: string;
  nameEn?: string;
  type: OrgType;
  logo?: string;
  primaryColor: string;
  website?: string;
  email: string;
  phone?: string;
  city: string;
  region: string;
  adminName: string;
  adminEmail: string;
  plan: SubscriptionPlan;
  planExpiresAt?: string;
  totalEvents: number;
  totalAttendance: number;
  isFoundingPartner: boolean;
  createdAt: string;
}

export interface OrgRegisterInput {
  name: string;
  type: OrgType;
  adminName: string;
  adminEmail: string;
  password: string;
  city: string;
  region: string;
  phone?: string;
  plan: SubscriptionPlan;
}
