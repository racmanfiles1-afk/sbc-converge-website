import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  Check,
  Copy,
  Database,
  ExternalLink,
  HeartHandshake,
  Home,
  Image as ImageIcon,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Megaphone,
  Menu,
  Moon,
  Settings,
  Sparkles,
  Sun,
  Users,
  Video,
  X,
} from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { CHURCH_LOGO_PATH } from '../data/seedData';
import { isSafeImageSrc } from '../utils/helpers';
import { ToastContainer } from '../components/ToastContainer';
import { AdminHomepageTab } from './admin/AdminHomepageTab';
import { AnnouncementsTab, DailyVersesTab, EventsTab, SermonsTab } from './admin/AdminContentTabs';
import { DevotionalsTab, GalleryTab, MinistriesTab } from './admin/AdminMediaDevotionalsTabs';
import { PrayerRequestsTab } from './admin/AdminSubmissionsTabs';
import { AdminSettingsTab } from './admin/AdminSettingsTab';

type AdminTab =
  | 'overview'
  | 'homepage'
  | 'verses'
  | 'announcements'
  | 'events'
  | 'sermons'
  | 'gallery'
  | 'ministries'
  | 'devotionals'
  | 'prayers'
  | 'settings';

const ROLE_LABELS: Record<'super_admin' | 'pastor' | 'editor', string> = {
  super_admin: 'Super Admin',
  pastor: 'Pastor',
  editor: 'Editor',
};

export function AdminPage() {
  const {
    user,
    authReady,
    adminRole,
    isAdmin,
    isPastoralAdmin,
    signInWithGoogle,
    signOutAdmin,
    settings,
    announcements,
    events,
    sermons,
    ministries,
    gallery,
    devotionals,
    dailyVerses,
    initializeStarterDatabase,
    theme,
    toggleTheme,
    showToast,
  } = useChurchData();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [copiedUid, setCopiedUid] = useState(false);

  const logoSrc = isSafeImageSrc(settings.logoUrl) ? settings.logoUrl : CHURCH_LOGO_PATH;

  const handleSignIn = async () => {
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } catch {
      showToast('Google sign-in was cancelled or blocked. Please try again.', 'info');
    } finally {
      setSigningIn(false);
    }
  };

  const handleCopyUid = async () => {
    if (!user?.uid) return;
    try {
      await navigator.clipboard.writeText(user.uid);
      setCopiedUid(true);
      showToast('User UID copied to clipboard.', 'success');
      window.setTimeout(() => setCopiedUid(false), 2500);
    } catch {
      showToast('Select and copy the UID shown above.', 'info');
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await initializeStarterDatabase();
    } catch {
      showToast('Could not initialize the database. Check your connection and permissions.', 'error');
    } finally {
      setSeeding(false);
    }
  };

  // Loading auth state
  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FB] dark:bg-[#080F1E]">
        <Loader2 className="w-6 h-6 animate-spin text-[#0F1F3D] dark:text-[#E7C25A]" />
        <ToastContainer />
      </div>
    );
  }

  // Signed out gate
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FB] dark:bg-[#080F1E] px-4 py-12">
        <div className="max-w-md w-full bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center">
          <img
            src={logoSrc}
            alt="SBC CONVERGE logo"
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-full mx-auto object-cover ring-2 ring-[#D4A42B]/70 mb-5"
          />
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
            {settings.churchName}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D] dark:text-white">
            Administrator Sign In
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Sign in with your authorized Google account to manage announcements, events, preaching, devotionals, and church settings.
          </p>
          <button
            type="button"
            disabled={signingIn}
            onClick={() => void handleSignIn()}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors disabled:opacity-60"
          >
            {signingIn && <Loader2 className="w-4 h-4 animate-spin" />}
            Continue with Google
          </button>
          <Link
            to="/"
            className="mt-5 inline-block text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-[#0F1F3D] dark:hover:text-white"
          >
            Return to Public Website
          </Link>
        </div>
        <ToastContainer />
      </div>
    );
  }

  // Signed in, but not an authorized admin
  if (!isAdmin || !adminRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FB] dark:bg-[#080F1E] px-4 py-12">
        <div className="max-w-lg w-full bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-[#8A6408] dark:text-[#E7C25A] flex items-center justify-center mx-auto mb-4">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[#0F1F3D] dark:text-white">
            Admin Access Pending
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            You are signed in as <span className="font-semibold">{user.email}</span>
            {!user.emailVerified && ' (unverified email)'}, which does not currently have administrator permissions. Share your User UID below with a church Super Admin to request access.
          </p>

          <div className="mt-5 p-3.5 rounded-lg bg-[#F8F9FB] dark:bg-[#080F1E] border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-left">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-slate-500">Your User UID</p>
              <p className="text-xs font-mono text-[#0F1F3D] dark:text-white truncate mt-0.5">
                {user.uid}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyUid()}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
            >
              {copiedUid ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedUid ? 'Copied' : 'Copy UID'}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E]"
            >
              Sign Out
            </button>
            <Link
              to="/"
              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white"
            >
              Return to Website
            </Link>
          </div>
        </div>
        <ToastContainer />
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; hidden?: boolean }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'homepage', label: 'Homepage & Countdown', icon: <Home className="w-4 h-4" /> },
    { id: 'verses', label: 'Daily Verses', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'announcements', label: 'Announcements', icon: <Megaphone className="w-4 h-4" /> },
    { id: 'events', label: 'Events', icon: <Calendar className="w-4 h-4" /> },
    { id: 'sermons', label: 'Preaching', icon: <Video className="w-4 h-4" /> },
    { id: 'gallery', label: 'Gallery', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'ministries', label: 'Ministries', icon: <Users className="w-4 h-4" /> },
    { id: 'devotionals', label: 'Devotionals', icon: <BookOpen className="w-4 h-4" /> },
    {
      id: 'prayers',
      label: 'Prayer Requests',
      icon: <HeartHandshake className="w-4 h-4" />,
    },
    { id: 'settings', label: 'Settings & Admins', icon: <Settings className="w-4 h-4" /> },
  ];

  const selectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  const stats: { label: string; value: number; tab: AdminTab }[] = [
    { label: 'Announcements', value: announcements.length, tab: 'announcements' },
    { label: 'Events & Activities', value: events.length, tab: 'events' },
    { label: 'Preaching', value: sermons.length, tab: 'sermons' },
    { label: 'Gallery Photos', value: gallery.length, tab: 'gallery' },
    { label: 'Ministries', value: ministries.length, tab: 'ministries' },
    { label: 'Devotionals', value: devotionals.length, tab: 'devotionals' },
    { label: 'Daily Bible Verses', value: dailyVerses.length, tab: 'verses' },
  ];

  return (
    <div className="min-h-screen flex bg-[#F8F9FB] dark:bg-[#080F1E] text-[#0F1F3D] dark:text-[#F1F4F9]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#0B1730] text-white border-r border-slate-800">
        <div className="h-16 px-5 flex items-center gap-3 border-b border-slate-800 shrink-0">
          <img
            src={logoSrc}
            alt="SBC CONVERGE logo"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full object-cover ring-2 ring-[#D4A42B]/70"
          />
          <div className="min-w-0">
            <p className="font-serif text-base font-bold leading-tight truncate">
              {settings.churchName}
            </p>
            <p className="text-[10px] tracking-[0.16em] uppercase text-[#E7C25A]">
              Admin Workspace
            </p>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Admin sections">
          {navItems
            .filter((i) => !i.hidden)
            .map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors text-left ${
                    active
                      ? 'bg-[#D4A42B] text-[#080F1E] font-semibold'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                  {item.id === 'prayers' && !isPastoralAdmin && (
                    <Lock className="w-3 h-3 ml-auto opacity-60" />
                  )}
                </button>
              );
            })}
        </nav>
        <div className="p-4 border-t border-slate-800 text-[11px] text-slate-400">
          <p className="truncate text-slate-200 font-medium">{user.displayName || user.email}</p>
          <p className="truncate">{user.email}</p>
          <p className="mt-1 text-[#E7C25A]">{ROLE_LABELS[adminRole]}</p>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60"
          />
          <aside className="relative w-64 max-w-[85vw] h-full bg-[#0B1730] text-white flex flex-col">
            <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800">
              <span className="font-serif text-base font-bold">Admin Workspace</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close menu"
                className="p-1.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTab(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-left ${
                      active
                        ? 'bg-[#D4A42B] text-[#080F1E] font-semibold'
                        : 'text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-[#0B1529]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white"
            >
              <Menu className="w-4 h-4" />
            </button>
            <h1 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white truncate">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
              {ROLE_LABELS[adminRole]}
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              View Site
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {!settings.seeded && (
                <div className="bg-[#0B1730] text-white border border-[#D4A42B]/40 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[#E7C25A] text-xs font-medium tracking-[0.14em] uppercase">
                      <Database className="w-3.5 h-3.5" />
                      One-Time Setup
                    </div>
                    <h2 className="font-serif text-2xl font-semibold">
                      Initialize Church Database
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                      Copy all official SBC CONVERGE announcements, events, preaching, ministries, devotionals, gallery categories, and 36 daily Bible verses into Firebase Firestore so you can edit or remove any entry permanently.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={seeding}
                    onClick={() => void handleSeed()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold rounded-lg bg-[#D4A42B] text-[#080F1E] hover:bg-[#E7C25A] transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
                  >
                    {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
                    {seeding ? 'Initializing…' : 'Initialize Church Database'}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {stats.map((s) => (
                  <button
                    key={s.tab}
                    type="button"
                    onClick={() => setActiveTab(s.tab)}
                    className="text-left p-5 rounded-xl bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 hover:border-[#B8860B]/60 dark:hover:border-[#E7C25A]/50 transition-colors"
                  >
                    <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
                    <p className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D] dark:text-white tabular-nums">
                      {s.value}
                    </p>
                  </button>
                ))}
              </div>

              <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
                <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                  Quick Notes for Administrators
                </h2>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
                  <li>
                    Official October–December announcements and preaching entries are pre-loaded with verbatim captions and Facebook links. Open each item to upload the original post graphic or click <span className="font-medium">Fetch FB Image</span>.
                  </li>
                  <li>
                    Photos uploaded directly from your device are compressed in the browser and stored on the running server (ephemeral across cold deployments). For permanent long-term storage, you can also paste an HTTPS image URL.
                  </li>
                  <li>
                    Daily Bible verses automatically advance at 12:00 AM Philippine Time (Asia/Manila). The countdown timer also uses Asia/Manila and shows your completed-event message once it reaches zero.
                  </li>
                  {isPastoralAdmin && (
                    <li>
                      Confidential prayer requests can be reviewed under{' '}
                      <button
                        type="button"
                        onClick={() => setActiveTab('prayers')}
                        className="text-[#8A6408] dark:text-[#E7C25A] font-medium underline underline-offset-2"
                      >
                        Prayer Requests
                      </button>
                      .
                    </li>
                  )}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'homepage' && <AdminHomepageTab />}
          {activeTab === 'verses' && <DailyVersesTab />}
          {activeTab === 'announcements' && <AnnouncementsTab />}
          {activeTab === 'events' && <EventsTab />}
          {activeTab === 'sermons' && <SermonsTab />}
          {activeTab === 'gallery' && <GalleryTab />}
          {activeTab === 'ministries' && <MinistriesTab />}
          {activeTab === 'devotionals' && <DevotionalsTab />}
          {activeTab === 'prayers' && <PrayerRequestsTab />}
          {activeTab === 'settings' && <AdminSettingsTab />}
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
