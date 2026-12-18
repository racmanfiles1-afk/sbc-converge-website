import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PublicLayout } from './components/Layout';
import { ChurchDataProvider } from './context/ChurchDataContext';
import { MediaAudioProvider } from './context/AudioContext';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MinistriesPage } from './pages/MinistriesPage';
import { EventsPage } from './pages/EventsPage';
import { SandaliPage } from './pages/SandaliPage';
import { SermonsPage } from './pages/SermonsPage';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { AnnouncementDetailPage } from './pages/AnnouncementDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { DevotionalsPage } from './pages/DevotionalsPage';
import { PrayerRequestPage } from './pages/PrayerRequestPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function AppRoutes() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route
          path="/*"
          element={
            <PublicLayout quotaExceeded={quotaExceeded}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/ministries" element={<MinistriesPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/sandali" element={<SandaliPage />} />
                <Route path="/preaching" element={<SermonsPage />} />
                <Route path="/sermons" element={<Navigate to="/preaching" replace />} />
                <Route path="/announcements" element={<AnnouncementsPage />} />
                <Route path="/announcements/:id" element={<AnnouncementDetailPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/devotionals" element={<DevotionalsPage />} />
                <Route path="/prayer-request" element={<PrayerRequestPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </PublicLayout>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ChurchDataProvider>
          <MediaAudioProvider>
            <AppRoutes />
          </MediaAudioProvider>
        </ChurchDataProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
