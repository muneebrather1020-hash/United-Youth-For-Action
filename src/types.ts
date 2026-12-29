export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export type ProjectStatus =
  | 'Proposed Concept'
  | 'Pilot Framework'
  | 'Active Demonstration'
  | 'Completed Study';

export type PublicationCategory =
  | 'Climate Research'
  | 'Sustainability Report'
  | 'Policy Brief'
  | 'Research Article'
  | 'Youth Perspective'
  | 'Development Study';

export type NewsCategory =
  | 'Announcement'
  | 'Event'
  | 'Research Update'
  | 'Community Activity';

export type AgeRange = 'Under 18' | '18–22' | '23–27' | '28–35' | '36+';

export type FocusAreaName =
  | 'Climate Action'
  | 'Poverty Reduction'
  | 'Youth Advocacy'
  | 'Sustainable Development Research'
  | 'Education and Awareness'
  | 'Community-Based Projects';

export type MembershipStatus = 'submitted' | 'under_review' | 'accepted' | 'declined';

export type InquiryTopic =
  | 'General Inquiry'
  | 'Research Collaboration'
  | 'Project Partnership'
  | 'Institutional Collaboration'
  | 'Media & Press'
  | 'Youth Leadership';

export type ContactStatus = 'new' | 'replied' | 'archived';

export interface SiteSettings {
  orgName: string;
  orgShortMark: string;
  heroHeadline: string;
  heroSubheading: string;
  missionStatement: string;
  visionStatement: string;
  contactEmail: string;
  headquartersNote?: string;
  socialLinkedIn?: string;
  socialX?: string;
  socialInstagram?: string;
  socialYouTube?: string;
  demoNoticeText?: string;
  updatedAt?: unknown;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  description: string;
  sdgNumbers: number[];
  location: string;
  status: ProjectStatus;
  focusArea: FocusAreaName | string;
  imageUrl?: string;
  isDemo: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PublicationItem {
  id: string;
  title: string;
  category: PublicationCategory;
  authors: string;
  abstract: string;
  body: string;
  sdgNumbers: number[];
  publishedDate: string;
  readTimeMinutes: number;
  imageUrl?: string;
  isDemo: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface NewsItem {
  id: string;
  title: string;
  category: NewsCategory;
  excerpt: string;
  body: string;
  publishedDate: string;
  location?: string;
  isDemo: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface MembershipApplication {
  id: string;
  fullName: string;
  email: string;
  country: string;
  ageRange: AgeRange;
  areaOfInterest: FocusAreaName;
  skills: string;
  motivation: string;
  status: MembershipStatus;
  reviewerNotes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  organization?: string;
  topic: InquiryTopic;
  message: string;
  status: ContactStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  source: string;
  createdAt?: unknown;
}

export interface PageViewRecord {
  id: string;
  path: string;
  dateKey: string;
  createdAt?: unknown;
}

export interface SdgGoal {
  number: number;
  title: string;
  shortTitle: string;
  color: string;
  textColor: '#FFFFFF' | '#0F172A';
  summary: string;
  fullDescription: string;
  keyTargets: string[];
  youthActions: string[];
  relatedFocusAreas: FocusAreaName[];
}

export interface FocusAreaDefinition {
  id: string;
  number: string;
  title: FocusAreaName;
  shortDescription: string;
  objectives: string[];
  sdgNumbers: number[];
  leadMetricLabel: string;
  leadMetricNote: string;
}
