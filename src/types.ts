export type AdminRole = 'super_admin' | 'pastor' | 'editor';

export type AnnouncementCategory =
  | 'Celebration'
  | 'Licensure & Exams'
  | 'Birthday'
  | 'Appreciation'
  | 'Church News';

export type SermonMediaType = 'Facebook Live Recording' | 'Preaching Photograph';

export type MinistryGroupType = 'Campus Fellowship' | 'Converge Group' | 'SocMed Ministry' | 'Other';

export type PrayerStatus = 'new' | 'received' | 'prayed';
export type InterestStatus = 'new' | 'contacted' | 'joined';

export const ANNOUNCEMENT_CATEGORIES: AnnouncementCategory[] = [
  'Celebration',
  'Licensure & Exams',
  'Birthday',
  'Appreciation',
  'Church News',
];

export const LIMITS = {
  churchName: 100,
  tagline: 240,
  headline: 160,
  subheadline: 360,
  url: 500,
  title: 160,
  shortLabel: 60,
  caption: 4000,
  description: 2000,
  verseText: 800,
  scriptureRef: 80,
  fullName: 120,
  email: 160,
  contactNumber: 40,
  prayerMessage: 3000,
  reason: 2000,
  adminNotes: 1000,
  reflection: 4000,
  application: 1500,
  prayer: 1500,
  maxEventPhotos: 12,
  maxActivities: 10,
} as const;

export interface SiteSettings {
  churchName: string;
  tagline: string;
  headline: string;
  subheadline: string;
  logoUrl: string;
  heroImageUrl: string;
  featuredVideoUrl: string;
  featuredVideoTitle: string;
  featuredVideoDate: string;
  pastorName: string;
  pastorTitle: string;
  pastorBio: string;
  pastorPhotoUrl: string;
  pastorFacebookUrl: string;
  countdownTitle: string;
  countdownSubtitle: string;
  countdownTargetIso: string;
  countdownCompletedMessage: string;
  countdownEnabled: boolean;
  defaultTheme: 'light' | 'dark';
  musicEnabled: boolean;
  musicTitle: string;
  musicYoutubeUrl: string;
  locationText: string;
  contactEmail: string;
  contactPhone: string;
  facebookUrl: string;
  theConvergenceUrl: string;
  igniteWorshipUrl: string;
  ktopiaUrl: string;
  seeded: boolean;
}

export interface DailyVerse {
  id: string;
  text: string;
  reference: string;
  translation: string;
  theme: string;
  order: number;
  isDefault?: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  category: AnnouncementCategory;
  caption: string;
  scriptureRef: string;
  scriptureText: string;
  dateLabel: string;
  monthGroup: string;
  publishedDate: string;
  facebookUrl: string;
  imageUrl: string;
  published: boolean;
  isDefault?: boolean;
}

export interface ChurchEvent {
  id: string;
  title: string;
  status: 'upcoming' | 'past';
  dateLabel: string;
  eventDate: string;
  timeLabel: string;
  location: string;
  description: string;
  coverImageUrl: string;
  photos: string[];
  isDefault?: boolean;
}

export interface Sermon {
  id: string;
  title: string;
  preacher: string;
  mediaType: SermonMediaType;
  dateLabel: string;
  sermonDate: string;
  facebookUrl: string;
  thumbnailUrl: string;
  description: string;
  scriptureRef: string;
  isDefault?: boolean;
}

export interface Ministry {
  id: string;
  name: string;
  subtitle: string;
  groupType: MinistryGroupType;
  description: string;
  activities: string[];
  schedule: string;
  facebookUrl?: string;
  imageUrl: string;
  order: number;
  isDefault?: boolean;
}

export interface SocMedTeam {
  id: string;
  name: string;
  role: string;
  description: string;
  icon: 'camera' | 'pen' | 'monitor' | 'palette' | 'mic' | 'sliders';
  imageUrl?: string;
  imageFit?: 'cover' | 'contain';
}

export interface RegularActivity {
  id: string;
  name: string;
  schedule: string | null;
  location: string | null;
  description: string;
  imageUrl: string;
  accentLabel: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: string;
  dateLabel: string;
  imageUrl: string;
  isDefault?: boolean;
}

export interface GalleryCategory {
  id: string;
  name: string;
  order: number;
  isDefault?: boolean;
}

export interface Devotional {
  id: string;
  title: string;
  dateLabel: string;
  publishedDate: string;
  bibleVerse: string;
  bibleReference: string;
  translation: string;
  reflection: string;
  application: string;
  prayer: string;
  author: string;
  status: 'published' | 'archived';
  isDefault?: boolean;
}

export interface PrayerRequest {
  id: string;
  fullName: string;
  email: string;
  message: string;
  status: PrayerStatus;
  adminNotes: string;
  emailNotified: boolean;
  createdAt?: string;
}

export interface MinistryInterest {
  id: string;
  fullName: string;
  email: string;
  contactNumber: string;
  preferredMinistry: string;
  reason: string;
  status: InterestStatus;
  createdAt?: string;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  displayName: string;
  role: AdminRole;
  createdAt?: string;
}
