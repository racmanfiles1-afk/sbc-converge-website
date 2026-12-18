import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  BOOTSTRAP_ADMIN_EMAIL,
  DEFAULT_ANNOUNCEMENTS,
  DEFAULT_DAILY_VERSES,
  DEFAULT_DEVOTIONALS,
  DEFAULT_EVENTS,
  DEFAULT_GALLERY_CATEGORIES,
  DEFAULT_GALLERY_PHOTOS,
  DEFAULT_MINISTRIES,
  DEFAULT_SERMONS,
  DEFAULT_SITE_SETTINGS,
} from '../data/seedData';
import type {
  AdminRole,
  Announcement,
  ChurchEvent,
  DailyVerse,
  Devotional,
  GalleryCategory,
  GalleryPhoto,
  Ministry,
  Sermon,
  SiteSettings,
} from '../types';
import { LIMITS } from '../types';
import { generateDocId, sanitizeUrlInput } from '../utils/helpers';

export interface ToastMessage {
  id: string;
  message: string;
  tone: 'success' | 'error' | 'info';
}

interface ChurchDataContextValue {
  // Auth
  user: User | null;
  authReady: boolean;
  adminRole: AdminRole | null;
  isAdmin: boolean;
  isPastoralAdmin: boolean;
  isSuperAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutAdmin: () => Promise<void>;

  // Data
  loading: boolean;
  settings: SiteSettings;
  announcements: Announcement[];
  events: ChurchEvent[];
  sermons: Sermon[];
  ministries: Ministry[];
  gallery: GalleryPhoto[];
  galleryCategories: GalleryCategory[];
  devotionals: Devotional[];
  dailyVerses: DailyVerse[];
  refreshPublicData: () => Promise<void>;

  // Theme
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (message: string, tone?: 'success' | 'error' | 'info') => void;
  dismissToast: (id: string) => void;

  // Admin Mutations
  saveSiteSettings: (next: SiteSettings) => Promise<void>;
  initializeStarterDatabase: () => Promise<void>;
  upsertAnnouncement: (item: Omit<Announcement, 'id' | 'isDefault'>, id?: string) => Promise<void>;
  deleteAnnouncement: (id: string, isDefault?: boolean) => Promise<void>;
  upsertEvent: (item: Omit<ChurchEvent, 'id' | 'isDefault'>, id?: string) => Promise<void>;
  deleteEvent: (id: string, isDefault?: boolean) => Promise<void>;
  upsertSermon: (item: Omit<Sermon, 'id' | 'isDefault'>, id?: string) => Promise<void>;
  deleteSermon: (id: string, isDefault?: boolean) => Promise<void>;
  upsertMinistry: (item: Omit<Ministry, 'id' | 'isDefault'>, id?: string) => Promise<void>;
  deleteMinistry: (id: string, isDefault?: boolean) => Promise<void>;
  upsertGalleryPhoto: (item: Omit<GalleryPhoto, 'id' | 'isDefault'>, id?: string) => Promise<void>;
  deleteGalleryPhoto: (id: string, isDefault?: boolean) => Promise<void>;
  addGalleryCategory: (name: string) => Promise<void>;
  deleteGalleryCategory: (id: string) => Promise<void>;
  upsertDevotional: (item: Omit<Devotional, 'id' | 'isDefault'>, id?: string) => Promise<void>;
  deleteDevotional: (id: string, isDefault?: boolean) => Promise<void>;
  upsertDailyVerse: (item: Omit<DailyVerse, 'id' | 'isDefault'>, id?: string) => Promise<void>;
  deleteDailyVerse: (id: string, isDefault?: boolean) => Promise<void>;

  // Public submissions
  submitPrayerRequest: (payload: {
    fullName: string;
    email: string;
    message: string;
    website?: string;
  }) => Promise<{ emailSent: boolean; emailConfigured: boolean }>;
  submitMinistryInterest: (payload: {
    fullName: string;
    email: string;
    contactNumber: string;
    preferredMinistry: string;
    reason: string;
    website?: string;
  }) => Promise<{ emailSent: boolean; emailConfigured: boolean }>;
}

const ChurchDataContext = createContext<ChurchDataContextValue | null>(null);

function clip(value: string | undefined | null, max: number): string {
  return (value ?? '').trim().slice(0, max);
}

function mergeById<T extends { id: string; isDefault?: boolean }>(
  defaults: T[],
  remote: T[],
  seeded: boolean
): T[] {
  if (seeded) return remote;
  if (remote.length === 0) return defaults;
  const remoteIds = new Set(remote.map((r) => r.id));
  return [...remote, ...defaults.filter((d) => !remoteIds.has(d.id))];
}

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem('sbcc-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage restriction
  }
  return 'light';
}

export function ChurchDataProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);

  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(DEFAULT_ANNOUNCEMENTS);
  const [events, setEvents] = useState<ChurchEvent[]>(DEFAULT_EVENTS);
  const [sermons, setSermons] = useState<Sermon[]>(DEFAULT_SERMONS);
  const [ministries, setMinistries] = useState<Ministry[]>(DEFAULT_MINISTRIES);
  const [gallery, setGallery] = useState<GalleryPhoto[]>(DEFAULT_GALLERY_PHOTOS);
  const [galleryCategories, setGalleryCategories] = useState<GalleryCategory[]>(DEFAULT_GALLERY_CATEGORIES);
  const [devotionals, setDevotionals] = useState<Devotional[]>(DEFAULT_DEVOTIONALS);
  const [dailyVerses, setDailyVerses] = useState<DailyVerse[]>(DEFAULT_DAILY_VERSES);

  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const userToggledThemeRef = useRef(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const isAdmin = adminRole !== null;
  const isPastoralAdmin = adminRole === 'super_admin' || adminRole === 'pastor';
  const isSuperAdmin = adminRole === 'super_admin';

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, tone: 'success' | 'error' | 'info' = 'info') => {
      const id = generateDocId('toast');
      setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
      window.setTimeout(() => dismissToast(id), 4500);
    },
    [dismissToast]
  );

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    userToggledThemeRef.current = true;
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('sbcc-theme', next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  // Resolve Firebase Auth + Admin RBAC
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser || !nextUser.emailVerified) {
        setAdminRole(null);
        setAuthReady(true);
        return;
      }
      if ((nextUser.email || '').toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()) {
        setAdminRole('super_admin');
        setAuthReady(true);
        return;
      }
      try {
        const snap = await getDoc(doc(db, 'admins', nextUser.uid));
        if (snap.exists()) {
          const role = snap.data()?.role;
          if (role === 'super_admin' || role === 'pastor' || role === 'editor') {
            setAdminRole(role);
          } else {
            setAdminRole(null);
          }
        } else {
          setAdminRole(null);
        }
      } catch {
        setAdminRole(null);
      } finally {
        setAuthReady(true);
      }
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutAdmin = useCallback(async () => {
    await signOut(auth);
    setAdminRole(null);
    showToast('Signed out of administrator account.', 'info');
  }, [showToast]);

  const refreshPublicData = useCallback(async () => {
    setLoading(true);
    try {
      const settingsSnap = await getDoc(doc(db, 'settings', 'site')).catch(() => null);
      let mergedSettings = DEFAULT_SITE_SETTINGS;
      if (settingsSnap && settingsSnap.exists()) {
        mergedSettings = { ...DEFAULT_SITE_SETTINGS, ...(settingsSnap.data() as Partial<SiteSettings>) };
      }
      setSettings(mergedSettings);

      if (!userToggledThemeRef.current) {
        try {
          const saved = localStorage.getItem('sbcc-theme');
          if (!saved && (mergedSettings.defaultTheme === 'light' || mergedSettings.defaultTheme === 'dark')) {
            setTheme(mergedSettings.defaultTheme);
          }
        } catch {
          // ignore
        }
      }

      const seeded = Boolean(mergedSettings.seeded);
      const canReadUnpublished = Boolean(adminRole);

      const [annSnap, evtSnap, serSnap, minSnap, galSnap, catSnap, devSnap, verSnap] = await Promise.all([
        getDocs(
          canReadUnpublished
            ? query(collection(db, 'announcements'), limit(100))
            : query(collection(db, 'announcements'), where('published', '==', true), limit(100))
        ).catch(() => null),
        getDocs(query(collection(db, 'events'), limit(100))).catch(() => null),
        getDocs(query(collection(db, 'sermons'), limit(100))).catch(() => null),
        getDocs(query(collection(db, 'ministries'), limit(50))).catch(() => null),
        getDocs(query(collection(db, 'gallery'), limit(150))).catch(() => null),
        getDocs(query(collection(db, 'galleryCategories'), limit(40))).catch(() => null),
        getDocs(
          canReadUnpublished
            ? query(collection(db, 'devotionals'), limit(100))
            : query(collection(db, 'devotionals'), where('status', '==', 'published'), limit(100))
        ).catch(() => null),
        getDocs(query(collection(db, 'dailyVerses'), limit(120))).catch(() => null),
      ]);

      const remoteAnn: Announcement[] = annSnap
        ? annSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Announcement, 'id'>), isDefault: false }))
        : [];
      const remoteEvt: ChurchEvent[] = evtSnap
        ? evtSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ChurchEvent, 'id'>), isDefault: false }))
        : [];
      const remoteSer: Sermon[] = serSnap
        ? serSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Sermon, 'id'>), isDefault: false }))
        : [];
      const remoteMin: Ministry[] = minSnap
        ? minSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Ministry, 'id'>), isDefault: false }))
        : [];
      const remoteGal: GalleryPhoto[] = galSnap
        ? galSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryPhoto, 'id'>), isDefault: false }))
        : [];
      const remoteCat: GalleryCategory[] = catSnap
        ? catSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryCategory, 'id'>), isDefault: false }))
        : [];
      const remoteDev: Devotional[] = devSnap
        ? devSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Devotional, 'id'>), isDefault: false }))
        : [];
      const remoteVer: DailyVerse[] = verSnap
        ? verSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<DailyVerse, 'id'>), isDefault: false }))
        : [];

      const finalAnn = mergeById(DEFAULT_ANNOUNCEMENTS, remoteAnn, seeded).sort((a, b) =>
        (b.publishedDate || '').localeCompare(a.publishedDate || '')
      );
      const finalEvt = mergeById(DEFAULT_EVENTS, remoteEvt, seeded).sort((a, b) =>
        (b.eventDate || '').localeCompare(a.eventDate || '')
      );
      const finalSer = mergeById(DEFAULT_SERMONS, remoteSer, seeded).sort((a, b) =>
        (b.sermonDate || '').localeCompare(a.sermonDate || '')
      );
      const finalMin = mergeById(DEFAULT_MINISTRIES, remoteMin, seeded).sort((a, b) => a.order - b.order);
      const finalGal = mergeById(DEFAULT_GALLERY_PHOTOS, remoteGal, seeded);
      const finalCat = mergeById(DEFAULT_GALLERY_CATEGORIES, remoteCat, seeded).sort((a, b) => a.order - b.order);
      const finalDev = mergeById(DEFAULT_DEVOTIONALS, remoteDev, seeded).sort((a, b) =>
        (b.publishedDate || '').localeCompare(a.publishedDate || '')
      );
      const finalVer = mergeById(DEFAULT_DAILY_VERSES, remoteVer, seeded).sort((a, b) => a.order - b.order);

      setAnnouncements(finalAnn);
      setEvents(finalEvt);
      setSermons(finalSer);
      setMinistries(finalMin);
      setGallery(finalGal);
      setGalleryCategories(finalCat);
      setDevotionals(finalDev);
      setDailyVerses(finalVer);
    } finally {
      setLoading(false);
    }
  }, [adminRole]);

  useEffect(() => {
    if (!authReady) return;
    void refreshPublicData();
  }, [authReady, refreshPublicData]);

  // --- Admin Mutations ---

  const saveSiteSettings = useCallback(
    async (next: SiteSettings) => {
      const payload = {
        churchName: clip(next.churchName, LIMITS.churchName) || 'SBC CONVERGE',
        tagline: clip(next.tagline, LIMITS.tagline) || DEFAULT_SITE_SETTINGS.tagline,
        headline: clip(next.headline, LIMITS.headline) || DEFAULT_SITE_SETTINGS.headline,
        subheadline: clip(next.subheadline, LIMITS.subheadline) || DEFAULT_SITE_SETTINGS.subheadline,
        logoUrl: sanitizeUrlInput(next.logoUrl),
        heroImageUrl: sanitizeUrlInput(next.heroImageUrl),
        featuredVideoUrl: sanitizeUrlInput(next.featuredVideoUrl),
        featuredVideoTitle: clip(next.featuredVideoTitle, LIMITS.title),
        featuredVideoDate: clip(next.featuredVideoDate, LIMITS.shortLabel),
        pastorName: clip(next.pastorName, LIMITS.fullName) || DEFAULT_SITE_SETTINGS.pastorName,
        pastorTitle: clip(next.pastorTitle, LIMITS.fullName) || 'Lead Pastor',
        pastorBio: clip(next.pastorBio, 3000),
        pastorPhotoUrl: sanitizeUrlInput(next.pastorPhotoUrl),
        pastorFacebookUrl: sanitizeUrlInput(next.pastorFacebookUrl),
        countdownTitle: clip(next.countdownTitle, LIMITS.title),
        countdownSubtitle: clip(next.countdownSubtitle, 240),
        countdownTargetIso: clip(next.countdownTargetIso, 60),
        countdownCompletedMessage: clip(next.countdownCompletedMessage, 280),
        countdownEnabled: Boolean(next.countdownEnabled),
        defaultTheme: (next.defaultTheme === 'dark' ? 'dark' : 'light') as 'light' | 'dark',
        musicEnabled: Boolean(next.musicEnabled),
        musicTitle: clip(next.musicTitle, 120),
        musicYoutubeUrl: sanitizeUrlInput(next.musicYoutubeUrl),
        locationText: clip(next.locationText, 240),
        contactEmail: clip(next.contactEmail, LIMITS.email),
        contactPhone: clip(next.contactPhone, 60),
        facebookUrl: sanitizeUrlInput(next.facebookUrl),
        theConvergenceUrl: sanitizeUrlInput(next.theConvergenceUrl),
        igniteWorshipUrl: sanitizeUrlInput(next.igniteWorshipUrl),
        ktopiaUrl: sanitizeUrlInput(next.ktopiaUrl),
        seeded: Boolean(next.seeded),
        updatedAt: serverTimestamp(),
      };
      try {
        await setDoc(doc(db, 'settings', 'site'), payload);
        setSettings({ ...next, defaultTheme: payload.defaultTheme, seeded: payload.seeded });
        showToast('Website settings saved.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'settings/site');
      }
    },
    [showToast]
  );

  const initializeStarterDatabase = useCallback(async () => {
    try {
      const batch = writeBatch(db);
      const now = serverTimestamp();

      for (const a of DEFAULT_ANNOUNCEMENTS) {
        batch.set(doc(db, 'announcements', a.id), {
          title: a.title,
          category: a.category,
          caption: a.caption,
          scriptureRef: a.scriptureRef,
          scriptureText: a.scriptureText,
          dateLabel: a.dateLabel,
          monthGroup: a.monthGroup,
          publishedDate: a.publishedDate,
          facebookUrl: a.facebookUrl,
          imageUrl: a.imageUrl,
          published: a.published,
          createdAt: now,
          updatedAt: now,
        });
      }
      for (const e of DEFAULT_EVENTS) {
        batch.set(doc(db, 'events', e.id), {
          title: e.title,
          status: e.status,
          dateLabel: e.dateLabel,
          eventDate: e.eventDate,
          timeLabel: e.timeLabel,
          location: e.location,
          description: e.description,
          coverImageUrl: e.coverImageUrl,
          photos: e.photos,
          createdAt: now,
          updatedAt: now,
        });
      }
      for (const s of DEFAULT_SERMONS) {
        batch.set(doc(db, 'sermons', s.id), {
          title: s.title,
          preacher: s.preacher,
          mediaType: s.mediaType,
          dateLabel: s.dateLabel,
          sermonDate: s.sermonDate,
          facebookUrl: s.facebookUrl,
          thumbnailUrl: s.thumbnailUrl,
          description: s.description,
          scriptureRef: s.scriptureRef,
          createdAt: now,
          updatedAt: now,
        });
      }
      for (const m of DEFAULT_MINISTRIES) {
        batch.set(doc(db, 'ministries', m.id), {
          name: m.name,
          subtitle: m.subtitle,
          groupType: m.groupType,
          description: m.description,
          activities: m.activities,
          schedule: m.schedule,
          facebookUrl: sanitizeUrlInput(m.facebookUrl || ''),
          imageUrl: m.imageUrl,
          order: m.order,
          createdAt: now,
          updatedAt: now,
        });
      }
      for (const c of DEFAULT_GALLERY_CATEGORIES) {
        batch.set(doc(db, 'galleryCategories', c.id), {
          name: c.name,
          order: c.order,
          createdAt: now,
        });
      }
      for (const g of DEFAULT_GALLERY_PHOTOS) {
        batch.set(doc(db, 'gallery', g.id), {
          title: g.title,
          caption: g.caption,
          category: g.category,
          dateLabel: g.dateLabel,
          imageUrl: g.imageUrl,
          createdAt: now,
          updatedAt: now,
        });
      }
      for (const d of DEFAULT_DEVOTIONALS) {
        batch.set(doc(db, 'devotionals', d.id), {
          title: d.title,
          dateLabel: d.dateLabel,
          publishedDate: d.publishedDate,
          bibleVerse: d.bibleVerse,
          bibleReference: d.bibleReference,
          translation: d.translation,
          reflection: d.reflection,
          application: d.application,
          prayer: d.prayer,
          author: d.author,
          status: d.status,
          createdAt: now,
          updatedAt: now,
        });
      }
      for (const v of DEFAULT_DAILY_VERSES) {
        batch.set(doc(db, 'dailyVerses', v.id), {
          text: v.text,
          reference: v.reference,
          translation: v.translation,
          theme: v.theme,
          order: v.order,
          createdAt: now,
          updatedAt: now,
        });
      }
      batch.set(doc(db, 'settings', 'site'), {
        churchName: clip(settings.churchName, LIMITS.churchName) || DEFAULT_SITE_SETTINGS.churchName,
        tagline: clip(settings.tagline, LIMITS.tagline) || DEFAULT_SITE_SETTINGS.tagline,
        headline: clip(settings.headline, LIMITS.headline) || DEFAULT_SITE_SETTINGS.headline,
        subheadline: clip(settings.subheadline, LIMITS.subheadline) || DEFAULT_SITE_SETTINGS.subheadline,
        logoUrl: sanitizeUrlInput(settings.logoUrl || DEFAULT_SITE_SETTINGS.logoUrl),
        heroImageUrl: sanitizeUrlInput(settings.heroImageUrl || DEFAULT_SITE_SETTINGS.heroImageUrl),
        featuredVideoUrl: sanitizeUrlInput(settings.featuredVideoUrl || DEFAULT_SITE_SETTINGS.featuredVideoUrl),
        featuredVideoTitle: clip(settings.featuredVideoTitle, LIMITS.title),
        featuredVideoDate: clip(settings.featuredVideoDate, LIMITS.shortLabel),
        pastorName: clip(settings.pastorName, LIMITS.fullName) || DEFAULT_SITE_SETTINGS.pastorName,
        pastorTitle: clip(settings.pastorTitle, LIMITS.fullName) || DEFAULT_SITE_SETTINGS.pastorTitle,
        pastorBio: clip(settings.pastorBio, 3000),
        pastorPhotoUrl: sanitizeUrlInput(settings.pastorPhotoUrl),
        pastorFacebookUrl: sanitizeUrlInput(settings.pastorFacebookUrl || DEFAULT_SITE_SETTINGS.pastorFacebookUrl),
        countdownTitle: clip(settings.countdownTitle, LIMITS.title),
        countdownSubtitle: clip(settings.countdownSubtitle, 240),
        countdownTargetIso: clip(settings.countdownTargetIso, 60) || DEFAULT_SITE_SETTINGS.countdownTargetIso,
        countdownCompletedMessage: clip(settings.countdownCompletedMessage, 280),
        countdownEnabled: Boolean(settings.countdownEnabled),
        defaultTheme: settings.defaultTheme === 'dark' ? 'dark' : 'light',
        musicEnabled: Boolean(settings.musicEnabled),
        musicTitle: clip(settings.musicTitle, 120),
        musicYoutubeUrl: sanitizeUrlInput(settings.musicYoutubeUrl),
        locationText: clip(settings.locationText, 240),
        contactEmail: clip(settings.contactEmail, LIMITS.email),
        contactPhone: clip(settings.contactPhone, 60),
        facebookUrl: sanitizeUrlInput(settings.facebookUrl),
        theConvergenceUrl: sanitizeUrlInput(settings.theConvergenceUrl),
        igniteWorshipUrl: sanitizeUrlInput(settings.igniteWorshipUrl),
        ktopiaUrl: sanitizeUrlInput(settings.ktopiaUrl),
        seeded: true,
        updatedAt: now,
      });

      await batch.commit();
      await refreshPublicData();
      showToast('Church database initialized with all official content.', 'success');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'batch-seed');
    }
  }, [refreshPublicData, settings, showToast]);

  const upsertAnnouncement = useCallback(
    async (item: Omit<Announcement, 'id' | 'isDefault'>, existingId?: string) => {
      const id = existingId || generateDocId('ann');
      const ref = doc(db, 'announcements', id);
      const data = {
        title: clip(item.title, LIMITS.title),
        category: item.category,
        caption: clip(item.caption, LIMITS.caption),
        scriptureRef: clip(item.scriptureRef, LIMITS.scriptureRef),
        scriptureText: clip(item.scriptureText, 400),
        dateLabel: clip(item.dateLabel, LIMITS.shortLabel),
        monthGroup: clip(item.monthGroup, LIMITS.shortLabel) || 'OCTOBER - DECEMBER ANNOUNCEMENTS',
        publishedDate: clip(item.publishedDate, 30),
        facebookUrl: sanitizeUrlInput(item.facebookUrl),
        imageUrl: sanitizeUrlInput(item.imageUrl),
        published: Boolean(item.published),
      };
      try {
        const snap = existingId ? await getDoc(ref) : null;
        if (snap && snap.exists()) {
          await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
        } else {
          await setDoc(ref, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
        }
        await refreshPublicData();
        showToast(snap?.exists() ? 'Announcement updated.' : 'Announcement created.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `announcements/${id}`);
      }
    },
    [refreshPublicData, showToast]
  );

  const deleteAnnouncement = useCallback(
    async (id: string, isDefault?: boolean) => {
      if (isDefault && !settings.seeded) {
        showToast('Click "Initialize Church Database" first to manage or remove starter entries.', 'info');
        return;
      }
      try {
        await deleteDoc(doc(db, 'announcements', id));
        setAnnouncements((prev) => prev.filter((a) => a.id !== id));
        showToast('Announcement deleted.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `announcements/${id}`);
      }
    },
    [settings.seeded, showToast]
  );

  const upsertEvent = useCallback(
    async (item: Omit<ChurchEvent, 'id' | 'isDefault'>, existingId?: string) => {
      const id = existingId || generateDocId('evt');
      const ref = doc(db, 'events', id);
      const data = {
        title: clip(item.title, LIMITS.title),
        status: item.status === 'upcoming' ? 'upcoming' : 'past',
        dateLabel: clip(item.dateLabel, LIMITS.shortLabel),
        eventDate: clip(item.eventDate, 30),
        timeLabel: clip(item.timeLabel, LIMITS.shortLabel),
        location: clip(item.location, 160),
        description: clip(item.description, LIMITS.description),
        coverImageUrl: sanitizeUrlInput(item.coverImageUrl),
        photos: item.photos.map(sanitizeUrlInput).filter(Boolean).slice(0, LIMITS.maxEventPhotos),
      };
      try {
        const snap = existingId ? await getDoc(ref) : null;
        if (snap && snap.exists()) {
          await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
        } else {
          await setDoc(ref, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
        }
        await refreshPublicData();
        showToast(snap?.exists() ? 'Event updated.' : 'Event created.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `events/${id}`);
      }
    },
    [refreshPublicData, showToast]
  );

  const deleteEvent = useCallback(
    async (id: string, isDefault?: boolean) => {
      if (isDefault && !settings.seeded) {
        showToast('Click "Initialize Church Database" first to manage starter entries.', 'info');
        return;
      }
      try {
        await deleteDoc(doc(db, 'events', id));
        setEvents((prev) => prev.filter((e) => e.id !== id));
        showToast('Event deleted.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `events/${id}`);
      }
    },
    [settings.seeded, showToast]
  );

  const upsertSermon = useCallback(
    async (item: Omit<Sermon, 'id' | 'isDefault'>, existingId?: string) => {
      const id = existingId || generateDocId('sermon');
      const ref = doc(db, 'sermons', id);
      const data = {
        title: clip(item.title, LIMITS.title),
        preacher: clip(item.preacher, LIMITS.fullName),
        mediaType: item.mediaType,
        dateLabel: clip(item.dateLabel, LIMITS.shortLabel),
        sermonDate: clip(item.sermonDate, 30),
        facebookUrl: sanitizeUrlInput(item.facebookUrl),
        thumbnailUrl: sanitizeUrlInput(item.thumbnailUrl),
        description: clip(item.description, 1000),
        scriptureRef: clip(item.scriptureRef, LIMITS.scriptureRef),
      };
      try {
        const snap = existingId ? await getDoc(ref) : null;
        if (snap && snap.exists()) {
          await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
        } else {
          await setDoc(ref, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
        }
        await refreshPublicData();
        showToast(snap?.exists() ? 'Preaching entry updated.' : 'Preaching entry added.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `sermons/${id}`);
      }
    },
    [refreshPublicData, showToast]
  );

  const deleteSermon = useCallback(
    async (id: string, isDefault?: boolean) => {
      if (isDefault && !settings.seeded) {
        showToast('Click "Initialize Church Database" first to manage starter entries.', 'info');
        return;
      }
      try {
        await deleteDoc(doc(db, 'sermons', id));
        setSermons((prev) => prev.filter((s) => s.id !== id));
        showToast('Preaching entry deleted.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `sermons/${id}`);
      }
    },
    [settings.seeded, showToast]
  );

  const upsertMinistry = useCallback(
    async (item: Omit<Ministry, 'id' | 'isDefault'>, existingId?: string) => {
      const id = existingId || generateDocId('min');
      const ref = doc(db, 'ministries', id);
      const data = {
        name: clip(item.name, 120),
        subtitle: clip(item.subtitle, 160),
        groupType: item.groupType,
        description: clip(item.description, LIMITS.description),
        activities: item.activities.map((a) => clip(a, 500)).filter(Boolean).slice(0, LIMITS.maxActivities),
        schedule: clip(item.schedule, 120),
        facebookUrl: sanitizeUrlInput(item.facebookUrl || ''),
        imageUrl: sanitizeUrlInput(item.imageUrl),
        order: Number.isFinite(item.order) ? Math.max(0, Math.min(1000, item.order)) : 10,
      };
      try {
        const snap = existingId ? await getDoc(ref) : null;
        if (snap && snap.exists()) {
          await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
        } else {
          await setDoc(ref, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
        }
        await refreshPublicData();
        showToast(snap?.exists() ? 'Ministry updated.' : 'Ministry added.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `ministries/${id}`);
      }
    },
    [refreshPublicData, showToast]
  );

  const deleteMinistry = useCallback(
    async (id: string, isDefault?: boolean) => {
      if (isDefault && !settings.seeded) {
        showToast('Click "Initialize Church Database" first to manage starter entries.', 'info');
        return;
      }
      try {
        await deleteDoc(doc(db, 'ministries', id));
        setMinistries((prev) => prev.filter((m) => m.id !== id));
        showToast('Ministry deleted.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `ministries/${id}`);
      }
    },
    [settings.seeded, showToast]
  );

  const upsertGalleryPhoto = useCallback(
    async (item: Omit<GalleryPhoto, 'id' | 'isDefault'>, existingId?: string) => {
      const id = existingId || generateDocId('gal');
      const ref = doc(db, 'gallery', id);
      const imageUrl = sanitizeUrlInput(item.imageUrl);
      if (!imageUrl) {
        throw new Error('Please upload an image or provide a valid HTTPS image URL.');
      }
      const data = {
        title: clip(item.title, 140),
        caption: clip(item.caption, 500),
        category: clip(item.category, 80),
        dateLabel: clip(item.dateLabel, LIMITS.shortLabel),
        imageUrl,
      };
      try {
        const snap = existingId ? await getDoc(ref) : null;
        if (snap && snap.exists()) {
          await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
        } else {
          await setDoc(ref, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
        }
        await refreshPublicData();
        showToast(snap?.exists() ? 'Photo updated.' : 'Photo added to gallery.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `gallery/${id}`);
      }
    },
    [refreshPublicData, showToast]
  );

  const deleteGalleryPhoto = useCallback(
    async (id: string, isDefault?: boolean) => {
      if (isDefault && !settings.seeded) {
        showToast('Click "Initialize Church Database" first to manage starter entries.', 'info');
        return;
      }
      try {
        await deleteDoc(doc(db, 'gallery', id));
        setGallery((prev) => prev.filter((g) => g.id !== id));
        showToast('Photo removed from gallery.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `gallery/${id}`);
      }
    },
    [settings.seeded, showToast]
  );

  const addGalleryCategory = useCallback(
    async (name: string) => {
      const clean = clip(name, 80);
      if (!clean) return;
      const id = generateDocId('cat');
      try {
        await setDoc(doc(db, 'galleryCategories', id), {
          name: clean,
          order: galleryCategories.length + 1,
          createdAt: serverTimestamp(),
        });
        await refreshPublicData();
        showToast(`Category "${clean}" created.`, 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `galleryCategories/${id}`);
      }
    },
    [galleryCategories.length, refreshPublicData, showToast]
  );

  const deleteGalleryCategory = useCallback(
    async (id: string) => {
      try {
        await deleteDoc(doc(db, 'galleryCategories', id));
        setGalleryCategories((prev) => prev.filter((c) => c.id !== id));
        showToast('Category removed.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `galleryCategories/${id}`);
      }
    },
    [showToast]
  );

  const upsertDevotional = useCallback(
    async (item: Omit<Devotional, 'id' | 'isDefault'>, existingId?: string) => {
      const id = existingId || generateDocId('dev');
      const ref = doc(db, 'devotionals', id);
      const data = {
        title: clip(item.title, LIMITS.title),
        dateLabel: clip(item.dateLabel, LIMITS.shortLabel),
        publishedDate: clip(item.publishedDate, 30),
        bibleVerse: clip(item.bibleVerse, LIMITS.verseText),
        bibleReference: clip(item.bibleReference, LIMITS.scriptureRef),
        translation: clip(item.translation, 24) || 'ESV',
        reflection: clip(item.reflection, LIMITS.reflection),
        application: clip(item.application, LIMITS.application),
        prayer: clip(item.prayer, LIMITS.prayer),
        author: clip(item.author, LIMITS.fullName),
        status: item.status === 'archived' ? 'archived' : 'published',
      };
      try {
        const snap = existingId ? await getDoc(ref) : null;
        if (snap && snap.exists()) {
          await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
        } else {
          await setDoc(ref, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
        }
        await refreshPublicData();
        showToast(snap?.exists() ? 'Devotional updated.' : 'Devotional published.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `devotionals/${id}`);
      }
    },
    [refreshPublicData, showToast]
  );

  const deleteDevotional = useCallback(
    async (id: string, isDefault?: boolean) => {
      if (isDefault && !settings.seeded) {
        showToast('Click "Initialize Church Database" first to manage starter entries.', 'info');
        return;
      }
      try {
        await deleteDoc(doc(db, 'devotionals', id));
        setDevotionals((prev) => prev.filter((d) => d.id !== id));
        showToast('Devotional deleted.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `devotionals/${id}`);
      }
    },
    [settings.seeded, showToast]
  );

  const upsertDailyVerse = useCallback(
    async (item: Omit<DailyVerse, 'id' | 'isDefault'>, existingId?: string) => {
      const id = existingId || generateDocId('v');
      const ref = doc(db, 'dailyVerses', id);
      const data = {
        text: clip(item.text, LIMITS.verseText),
        reference: clip(item.reference, LIMITS.scriptureRef),
        translation: clip(item.translation, 24) || 'ESV',
        theme: clip(item.theme, 60),
        order: Number.isFinite(item.order) ? Math.max(0, Math.min(10000, item.order)) : dailyVerses.length + 1,
      };
      try {
        const snap = existingId ? await getDoc(ref) : null;
        if (snap && snap.exists()) {
          await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
        } else {
          await setDoc(ref, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
        }
        await refreshPublicData();
        showToast(snap?.exists() ? 'Bible verse updated.' : 'Bible verse added.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `dailyVerses/${id}`);
      }
    },
    [dailyVerses.length, refreshPublicData, showToast]
  );

  const deleteDailyVerse = useCallback(
    async (id: string, isDefault?: boolean) => {
      if (isDefault && !settings.seeded) {
        showToast('Click "Initialize Church Database" first to manage starter verses.', 'info');
        return;
      }
      try {
        await deleteDoc(doc(db, 'dailyVerses', id));
        setDailyVerses((prev) => prev.filter((v) => v.id !== id));
        showToast('Bible verse removed.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `dailyVerses/${id}`);
      }
    },
    [settings.seeded, showToast]
  );

  // --- Public Submissions ---

  const submitPrayerRequest = useCallback(
    async (payload: { fullName: string; email: string; message: string; website?: string }) => {
      const fullName = clip(payload.fullName, LIMITS.fullName);
      const email = clip(payload.email, LIMITS.email);
      const message = clip(payload.message, LIMITS.prayerMessage);
      if (message.length < 3) {
        throw new Error('Please share a brief prayer request before sending.');
      }
      const id = generateDocId('prayer');
      try {
        await setDoc(doc(db, 'prayerRequests', id), {
          fullName,
          email,
          message,
          status: 'new',
          adminNotes: '',
          emailNotified: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `prayerRequests/${id}`);
      }

      try {
        const resp = await fetch('/api/contact/prayer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fullName, email, message, website: payload.website || '' }),
        });
        const data = (await resp.json().catch(() => ({}))) as {
          emailSent?: boolean;
          emailConfigured?: boolean;
        };
        return {
          emailSent: Boolean(data.emailSent),
          emailConfigured: Boolean(data.emailConfigured),
        };
      } catch {
        return { emailSent: false, emailConfigured: false };
      }
    },
    []
  );

  const submitMinistryInterest = useCallback(
    async (payload: {
      fullName: string;
      email: string;
      contactNumber: string;
      preferredMinistry: string;
      reason: string;
      website?: string;
    }) => {
      const fullName = clip(payload.fullName, LIMITS.fullName);
      const email = clip(payload.email, LIMITS.email);
      const contactNumber = clip(payload.contactNumber, LIMITS.contactNumber);
      const preferredMinistry = clip(payload.preferredMinistry, 120);
      const reason = clip(payload.reason, LIMITS.reason);
      if (fullName.length < 2 || email.length < 3 || contactNumber.length < 5 || !preferredMinistry || reason.length < 3) {
        throw new Error('Please complete all required fields.');
      }
      const id = generateDocId('interest');
      try {
        await setDoc(doc(db, 'ministryInterests', id), {
          fullName,
          email,
          contactNumber,
          preferredMinistry,
          reason,
          status: 'new',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `ministryInterests/${id}`);
      }

      try {
        const resp = await fetch('/api/contact/ministry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName,
            email,
            contactNumber,
            preferredMinistry,
            reason,
            website: payload.website || '',
          }),
        });
        const data = (await resp.json().catch(() => ({}))) as {
          emailSent?: boolean;
          emailConfigured?: boolean;
        };
        return {
          emailSent: Boolean(data.emailSent),
          emailConfigured: Boolean(data.emailConfigured),
        };
      } catch {
        return { emailSent: false, emailConfigured: false };
      }
    },
    []
  );

  return (
    <ChurchDataContext.Provider
      value={{
        user,
        authReady,
        adminRole,
        isAdmin,
        isPastoralAdmin,
        isSuperAdmin,
        signInWithGoogle,
        signOutAdmin,
        loading,
        settings,
        announcements,
        events,
        sermons,
        ministries,
        gallery,
        galleryCategories,
        devotionals,
        dailyVerses,
        refreshPublicData,
        theme,
        toggleTheme,
        toasts,
        showToast,
        dismissToast,
        saveSiteSettings,
        initializeStarterDatabase,
        upsertAnnouncement,
        deleteAnnouncement,
        upsertEvent,
        deleteEvent,
        upsertSermon,
        deleteSermon,
        upsertMinistry,
        deleteMinistry,
        upsertGalleryPhoto,
        deleteGalleryPhoto,
        addGalleryCategory,
        deleteGalleryCategory,
        upsertDevotional,
        deleteDevotional,
        upsertDailyVerse,
        deleteDailyVerse,
        submitPrayerRequest,
        submitMinistryInterest,
      }}
    >
      {children}
    </ChurchDataContext.Provider>
  );
}

export function useChurchData() {
  const ctx = useContext(ChurchDataContext);
  if (!ctx) throw new Error('useChurchData must be used inside ChurchDataProvider.');
  return ctx;
}
