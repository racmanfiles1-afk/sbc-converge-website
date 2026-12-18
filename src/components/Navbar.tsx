import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Shield, Sun, X } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { CHURCH_LOGO_PATH } from '../data/seedData';
import { isSafeImageSrc } from '../utils/helpers';

const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Ministries', to: '/ministries' },
  { label: 'Events', to: '/events' },
  { label: 'Preaching', to: '/preaching' },
  { label: 'Announcements', to: '/announcements' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Devotionals', to: '/devotionals' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const { settings, theme, toggleTheme, isAdmin } = useChurchData();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';
  const transparent = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const logoSrc = isSafeImageSrc(settings.logoUrl) ? settings.logoUrl : CHURCH_LOGO_PATH;

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-[72px] w-full transition-colors duration-200 ${
          transparent
            ? 'bg-[#080F1E]/55 backdrop-blur-md border-b border-white/15 text-white'
            : 'bg-white/95 dark:bg-[#080F1E]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90 text-[#0F1F3D] dark:text-[#F1F4F9]'
        }`}
      >
        <div className="max-w-[1380px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand mark */}
          <Link
            to="/"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
            aria-label={`${settings.churchName} Home`}
          >
            <img
              src={logoSrc}
              alt={`${settings.churchName} logo`}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover ring-2 ring-[#D4A42B]/75 transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <span className="font-serif text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0">
              {settings.churchName}
            </span>
          </Link>

          {/* Zone 2: Clean single-line desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-5 text-[13px] font-medium"
          >
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    transparent
                      ? isActive
                        ? 'text-[#E7C25A]'
                        : 'text-white/90 hover:text-white'
                      : isActive
                        ? 'text-[#8A6408] dark:text-[#E7C25A]'
                        : 'text-slate-700 dark:text-slate-300 hover:text-[#0F1F3D] dark:hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-opacity duration-150 ${
                        isActive ? 'opacity-100 bg-[#D4A42B]' : 'opacity-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Theme toggle + primary Prayer Request CTA + mobile menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            {isAdmin && (
              <Link
                to="/admin"
                title="Open Admin Dashboard"
                aria-label="Open Admin Dashboard"
                className={`hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors ${
                  transparent
                    ? 'border-white/25 text-white hover:bg-white/10'
                    : 'border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Shield className="w-4 h-4" />
              </Link>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors ${
                transparent
                  ? 'border-white/25 text-white hover:bg-white/10'
                  : 'border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              to="/prayer-request"
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                transparent
                  ? 'bg-[#D4A42B] text-[#080F1E] hover:bg-[#E7C25A]'
                  : 'bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A]'
              }`}
            >
              Prayer Request
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors ${
                transparent
                  ? 'border-white/25 text-white hover:bg-white/10'
                  : 'border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close navigation menu backdrop"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-[#080F1E]/60 backdrop-blur-xs"
          />
          <aside className="relative ml-auto w-full max-w-xs h-full bg-white dark:bg-[#0B1529] text-[#0F1F3D] dark:text-[#F1F4F9] border-l border-slate-200 dark:border-slate-800 flex flex-col overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between px-5 h-[72px] border-b border-slate-200 dark:border-slate-800 shrink-0">
              <Link to="/" className="flex items-center gap-2.5">
                <img
                  src={logoSrc}
                  alt={`${settings.churchName} logo`}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-[#D4A42B]/70"
                />
                <span className="font-serif text-lg font-bold">{settings.churchName}</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 px-4 py-5 flex flex-col gap-1">
              {PRIMARY_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3.5 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0F1F3D] text-white dark:bg-[#D4A42B]/15 dark:text-[#E7C25A]'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/prayer-request"
                className={({ isActive }) =>
                  `mt-2 px-3.5 py-3 rounded-lg text-sm font-semibold text-center transition-colors ${
                    isActive
                      ? 'bg-[#B8860B] text-white'
                      : 'bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E]'
                  }`
                }
              >
                Prayer Request
              </NavLink>
            </nav>

            <div className="px-5 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F1F3D] dark:hover:text-white"
              >
                <Shield className="w-3.5 h-3.5" />
                Admin Dashboard
              </Link>
              <span>Est. 1998</span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
