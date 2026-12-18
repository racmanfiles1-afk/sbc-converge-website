import { Link } from 'react-router-dom';
import { MapPin, Music, Shield } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { useMediaAudio } from '../context/AudioContext';
import { CHURCH_LOGO_PATH } from '../data/seedData';
import { isSafeHref, isSafeImageSrc } from '../utils/helpers';
import { FacebookIcon } from './SocialIcons';

export function Footer() {
  const { settings } = useChurchData();
  const { isDismissed, restorePlayer } = useMediaAudio();
  const logoSrc = isSafeImageSrc(settings.logoUrl) ? settings.logoUrl : CHURCH_LOGO_PATH;

  const socials = [
    { label: 'Pastor Arnel Marianito', url: settings.pastorFacebookUrl },
    { label: 'The Convergence', url: settings.theConvergenceUrl },
    { label: 'Ignite Worship', url: settings.igniteWorshipUrl },
    { label: 'KTopia', url: settings.ktopiaUrl },
  ].filter((s) => isSafeHref(s.url));

  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#081225] text-slate-200 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <img
                src={logoSrc}
                alt={`${settings.churchName} logo`}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover ring-2 ring-[#D4A42B]/70"
              />
              <div>
                <p className="font-serif text-xl font-bold text-white leading-tight">
                  {settings.churchName}
                </p>
                <p className="text-xs text-slate-400">Sorsogon Baptist Church Converge · Est. 1998</p>
              </div>
            </Link>
            <p className="font-serif italic text-base text-[#E7C25A] leading-relaxed max-w-sm">
              “{settings.tagline}”
            </p>
            <div className="flex items-start gap-2 text-sm text-slate-300 pt-1">
              <MapPin className="w-4 h-4 text-[#D4A42B] shrink-0 mt-0.5" />
              <span>{settings.locationText}</span>
            </div>
          </div>

          {/* Church Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E7C25A] mb-4">
              Church
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="text-slate-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-slate-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/ministries" className="text-slate-300 hover:text-white transition-colors">Ministries</Link></li>
              <li><Link to="/events" className="text-slate-300 hover:text-white transition-colors">Events</Link></li>
              <li><Link to="/contact" className="text-slate-300 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E7C25A] mb-4">
              Word & Community
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/preaching" className="text-slate-300 hover:text-white transition-colors">Preaching</Link></li>
              <li><Link to="/announcements" className="text-slate-300 hover:text-white transition-colors">Announcements</Link></li>
              <li><Link to="/gallery" className="text-slate-300 hover:text-white transition-colors">Photo Gallery</Link></li>
              <li><Link to="/devotionals" className="text-slate-300 hover:text-white transition-colors">Devotionals</Link></li>
              <li><Link to="/prayer-request" className="text-slate-300 hover:text-white transition-colors">Prayer Request</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E7C25A] mb-4">
              Connect on Facebook
            </h3>
            <ul className="space-y-2.5 text-sm">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
                  >
                    <FacebookIcon className="w-4 h-4 text-[#D4A42B] shrink-0" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {settings.churchName} (Sorsogon Baptist Church Converge). All rights reserved. To God be all the glory.
          </p>
          <div className="flex items-center gap-5">
            {settings.musicEnabled && isDismissed && (
              <button
                type="button"
                onClick={restorePlayer}
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#E7C25A] transition-colors"
              >
                <Music className="w-3.5 h-3.5" />
                Enable Music Player
              </button>
            )}
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
