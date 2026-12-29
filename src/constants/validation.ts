import type {
  AgeRange,
  FocusAreaName,
  InquiryTopic,
  NewsCategory,
  ProjectStatus,
  PublicationCategory,
} from '../types';

export const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export const DATE_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const LIMITS = {
  orgNameMin: 2,
  orgNameMax: 120,
  orgShortMarkMin: 2,
  orgShortMarkMax: 16,
  heroHeadlineMin: 4,
  heroHeadlineMax: 160,
  heroSubheadingMin: 10,
  heroSubheadingMax: 500,
  missionMin: 10,
  missionMax: 1000,
  visionMin: 10,
  visionMax: 1000,
  emailMin: 5,
  emailMax: 160,
  fullNameMin: 2,
  fullNameMax: 120,
  countryMin: 2,
  countryMax: 100,
  skillsMin: 2,
  skillsMax: 600,
  motivationMin: 15,
  motivationMax: 2000,
  organizationMax: 160,
  messageMin: 10,
  messageMax: 2500,
  reviewerNotesMax: 1000,
  projectTitleMin: 3,
  projectTitleMax: 160,
  projectSummaryMin: 10,
  projectSummaryMax: 400,
  projectDescriptionMin: 10,
  projectDescriptionMax: 4000,
  locationMin: 2,
  locationMax: 120,
  publicationTitleMin: 3,
  publicationTitleMax: 200,
  authorsMin: 2,
  authorsMax: 240,
  abstractMin: 10,
  abstractMax: 1200,
  publicationBodyMin: 10,
  publicationBodyMax: 12000,
  newsTitleMin: 3,
  newsTitleMax: 200,
  newsExcerptMin: 10,
  newsExcerptMax: 400,
  newsBodyMin: 10,
  newsBodyMax: 6000,
  imageUrlMax: 500,
  sdgListMax: 6,
  readTimeMin: 1,
  readTimeMax: 180,
} as const;

export const AGE_RANGES: AgeRange[] = ['Under 18', '18–22', '23–27', '28–35', '36+'];

export const FOCUS_AREA_NAMES: FocusAreaName[] = [
  'Climate Action',
  'Poverty Reduction',
  'Youth Advocacy',
  'Sustainable Development Research',
  'Education and Awareness',
  'Community-Based Projects',
];

export const PROJECT_STATUSES: ProjectStatus[] = [
  'Proposed Concept',
  'Pilot Framework',
  'Active Demonstration',
  'Completed Study',
];

export const PUBLICATION_CATEGORIES: PublicationCategory[] = [
  'Climate Research',
  'Sustainability Report',
  'Policy Brief',
  'Research Article',
  'Youth Perspective',
  'Development Study',
];

export const NEWS_CATEGORIES: NewsCategory[] = [
  'Announcement',
  'Event',
  'Research Update',
  'Community Activity',
];

export const INQUIRY_TOPICS: InquiryTopic[] = [
  'General Inquiry',
  'Research Collaboration',
  'Project Partnership',
  'Institutional Collaboration',
  'Media & Press',
  'Youth Leadership',
];

export const ADMIN_BOOTSTRAP_EMAIL = 'muneebrather1020@gmail.com';

export type ValidationErrors<T extends string> = Partial<Record<T, string>>;

export function isValidEmailAddress(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length >= LIMITS.emailMin && trimmed.length <= LIMITS.emailMax && EMAIL_REGEX.test(trimmed);
}

export function validateMembershipInput(input: {
  fullName: string;
  email: string;
  country: string;
  ageRange: string;
  areaOfInterest: string;
  skills: string;
  motivation: string;
}): ValidationErrors<'fullName' | 'email' | 'country' | 'ageRange' | 'areaOfInterest' | 'skills' | 'motivation'> {
  const errors: ValidationErrors<'fullName' | 'email' | 'country' | 'ageRange' | 'areaOfInterest' | 'skills' | 'motivation'> = {};
  const name = input.fullName.trim();
  if (name.length < LIMITS.fullNameMin || name.length > LIMITS.fullNameMax) {
    errors.fullName = 'Please enter your full name (2–120 characters).';
  }
  if (!isValidEmailAddress(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  const country = input.country.trim();
  if (country.length < LIMITS.countryMin || country.length > LIMITS.countryMax) {
    errors.country = 'Please enter your country or territory.';
  }
  if (!AGE_RANGES.includes(input.ageRange as AgeRange)) {
    errors.ageRange = 'Please select an age range.';
  }
  if (!FOCUS_AREA_NAMES.includes(input.areaOfInterest as FocusAreaName)) {
    errors.areaOfInterest = 'Please select an area of interest.';
  }
  const skills = input.skills.trim();
  if (skills.length < LIMITS.skillsMin || skills.length > LIMITS.skillsMax) {
    errors.skills = 'Please describe at least one skill or area of experience.';
  }
  const motivation = input.motivation.trim();
  if (motivation.length < LIMITS.motivationMin || motivation.length > LIMITS.motivationMax) {
    errors.motivation = 'Please share a brief motivation (at least 15 characters).';
  }
  return errors;
}

export function validateContactInput(input: {
  fullName: string;
  email: string;
  organization: string;
  topic: string;
  message: string;
}): ValidationErrors<'fullName' | 'email' | 'organization' | 'topic' | 'message'> {
  const errors: ValidationErrors<'fullName' | 'email' | 'organization' | 'topic' | 'message'> = {};
  const name = input.fullName.trim();
  if (name.length < LIMITS.fullNameMin || name.length > LIMITS.fullNameMax) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmailAddress(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.organization.trim().length > LIMITS.organizationMax) {
    errors.organization = 'Organization name must be 160 characters or fewer.';
  }
  if (!INQUIRY_TOPICS.includes(input.topic as InquiryTopic)) {
    errors.topic = 'Please select a topic for your inquiry.';
  }
  const msg = input.message.trim();
  if (msg.length < LIMITS.messageMin || msg.length > LIMITS.messageMax) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export function validateSdgSelection(sdgNumbers: number[]): string | null {
  if (!Array.isArray(sdgNumbers) || sdgNumbers.length < 1) {
    return 'Select at least one UN SDG (1–17).';
  }
  if (sdgNumbers.length > LIMITS.sdgListMax) {
    return `You can select up to ${LIMITS.sdgListMax} SDGs per entry.`;
  }
  const invalid = sdgNumbers.some((n) => !Number.isInteger(n) || n < 1 || n > 17);
  if (invalid) {
    return 'SDG numbers must be integers between 1 and 17.';
  }
  return null;
}

export function sanitizeDateKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}
