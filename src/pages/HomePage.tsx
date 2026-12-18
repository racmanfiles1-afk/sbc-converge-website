import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, GraduationCap, MapPin, Users } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { CHURCH_HERO_PATH, CHURCH_LOGO_PATH, REGULAR_ACTIVITIES } from '../data/seedData';
import { isSafeImageSrc } from '../utils/helpers';
import { DailyVerseCard } from '../components/DailyVerseCard';
import { CountdownSection } from '../components/CountdownSection';
import { FacebookVideoFrame } from '../components/FacebookVideoFrame';
import { AnnouncementCard } from '../components/AnnouncementCard';
import { SafeMediaImage } from '../components/EditorialPlate';

export function HomePage() {
  const { settings, ministries, announcements, events } = useChurchData();

  const logoSrc = isSafeImageSrc(settings.logoUrl) ? settings.logoUrl : CHURCH_LOGO_PATH;
  const heroSrc = isSafeImageSrc(settings.heroImageUrl) ? settings.heroImageUrl : CHURCH_HERO_PATH;

  const latestAnnouncements = announcements.filter((a) => a.published).slice(0, 3);
  const upcomingEvents = events.filter((e) => e.status === 'upcoming').slice(0, 3);
  const convergeGroups = ministries.filter((m) => m.groupType === 'Converge Group').slice(0, 4);

  return (
    <div>
      {/* A. Hero Section */}
      <section className="relative -mt-[72px] min-h-[90vh] flex flex-col justify-between bg-[#080F1E] text-white overflow-hidden">
        <img
          src={heroSrc}
          alt="Morning Worship at SBC CONVERGE sanctuary"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#060D1C]/80 via-[#081226]/70 to-[#060D1C]/92"
        />

        <div className="relative z-10 flex-1 flex items-center pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center mb-6"
            >
              <img
                src={logoSrc}
                alt={`${settings.churchName} official logo`}
                referrerPolicy="no-referrer"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover ring-[3px] ring-[#D4A42B] shadow-2xl"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#F0CE6B] mb-4 max-w-2xl mx-auto"
            >
              {settings.tagline}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.06] tracking-tight text-white max-w-4xl mx-auto"
            >
              {settings.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-base sm:text-xl text-slate-200 leading-relaxed max-w-2xl mx-auto font-normal"
            >
              {settings.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-lg bg-[#D4A42B] text-[#080F1E] hover:bg-[#E7C25A] transition-colors whitespace-nowrap"
              >
                Learn About Us
              </Link>
              <a
                href="#latest-worship"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-lg border border-white/45 bg-white/10 text-white hover:bg-white/20 backdrop-blur-xs transition-colors whitespace-nowrap"
              >
                Join Our Worship
              </a>
              <Link
                to="/sandali"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-lg border border-white/45 bg-white/10 text-white hover:bg-white/20 backdrop-blur-xs transition-colors whitespace-nowrap"
              >
                Events
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Quiet institutional bar */}
        <div className="relative z-10 border-t border-white/15 bg-[#060D1C]/65 backdrop-blur-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-xs text-slate-200">
            <span>Sorsogon Baptist Church Converge</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/35">·</span>
            <span>{settings.locationText}</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/35">·</span>
            <span>Established 1998</span>
          </div>
        </div>
      </section>

      {/* B. Daily Bible Verse */}
      <DailyVerseCard />

      {/* C. Countdown Section */}
      <CountdownSection />

      {/* D. Latest Sunday Worship */}
      <section
        id="latest-worship"
        aria-labelledby="latest-worship-heading"
        className="py-16 lg:py-24 bg-[#F8F9FB] dark:bg-[#080F1E]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
                Sunday Worship · Facebook Live
              </p>
              <h2
                id="latest-worship-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F1F3D] dark:text-white leading-tight"
              >
                LATEST SUNDAY WORSHIP
              </h2>
            </div>
            <Link
              to="/preaching"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1F3D] dark:text-[#E7C25A] hover:underline whitespace-nowrap shrink-0"
            >
              Browse All Preaching
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <FacebookVideoFrame
            url={settings.featuredVideoUrl}
            title={settings.featuredVideoTitle || 'Sunday Worship Service'}
            dateLabel={settings.featuredVideoDate || 'Latest Recording'}
            ctaLabel="WATCH ON FACEBOOK"
          />
        </div>
      </section>

      {/* E. Church Introduction */}
      <section
        aria-labelledby="intro-heading"
        className="py-16 lg:py-24 bg-white dark:bg-[#0B1529] border-y border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                Who We Are · Since 1998
              </p>
              <h2
                id="intro-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#0F1F3D] dark:text-white leading-[1.15]"
              >
                Rooted in the Gospel, Serving Sorsogon City and Beyond
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Founded in 1998 in Baribag, Bibincahan, Sorsogon City, SBC CONVERGE (Sorsogon Baptist Church Converge) is a welcoming Baptist church family led by {settings.pastorName}. We gather from all walks of life to worship God, grow as disciples of Jesus Christ, and love our community in practical, lasting ways.
              </p>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-1.5">
                    Our Vision
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    Proclaim the gospel to all people and disciple them to be Christlike.
                  </p>
                  <p className="text-xs font-serif italic text-slate-500 dark:text-slate-400 mt-1">
                    Matthew 28:19–20
                  </p>
                </div>
                <div>
                  <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-1.5">
                    Our Mission
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    Committed to love God and love people; empowered to make an impact in Sorsogon and beyond.
                  </p>
                </div>
              </div>
              <div className="pt-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
                >
                  Learn More About Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0B1730]">
                <img
                  src="/assets/aistudio/SUNDAY_f88f06bf.png"
                  alt="The cross atop the SBC CONVERGE church building against the sky"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p className="mt-3 text-xs font-serif italic text-slate-500 dark:text-slate-400">
                SBC CONVERGE Sanctuary · Baribag, Bibincahan, Sorsogon City, Philippines
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regular Church Activities */}
      <section aria-labelledby="regular-heading" className="py-16 lg:py-20 bg-[#EFF2F7]/70 dark:bg-[#080F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
              Gather With Us
            </p>
            <h2
              id="regular-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white"
            >
              Regular Church Activities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REGULAR_ACTIVITIES.map((act) => (
              <div
                key={act.id}
                className="flex flex-col bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <SafeMediaImage
                    src={act.imageUrl}
                    alt={act.name}
                    fallback={{
                      kicker: act.accentLabel,
                      title: act.name,
                      logoUrl: settings.logoUrl,
                      variant: 'navy',
                      compact: true,
                    }}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
                    {act.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                    {act.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {act.schedule ? (
                      <p className="flex items-center gap-1.5 font-medium text-[#8A6408] dark:text-[#E7C25A]">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span>{act.schedule}</span>
                      </p>
                    ) : (
                      <p className="text-slate-500 dark:text-slate-400">
                        Check our announcements for schedule updates
                      </p>
                    )}
                    {act.location && (
                      <p className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{act.location}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Ministries Preview */}
      <section aria-labelledby="ministries-heading" className="py-16 lg:py-24 bg-white dark:bg-[#0B1529] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
                Find Your Place · Serve With Purpose
              </p>
              <h2
                id="ministries-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F1F3D] dark:text-white"
              >
                Converge Groups & Ministries
              </h2>
            </div>
            <Link
              to="/ministries"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1F3D] dark:text-[#E7C25A] hover:underline whitespace-nowrap shrink-0"
            >
              Explore All Ministries
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {convergeGroups.map((group) => (
              <div
                key={group.id}
                className="flex flex-col bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#0B1730]">
                  <SafeMediaImage
                    src={group.imageUrl}
                    alt={group.name}
                    className="w-full h-full object-contain"
                    fallback={{
                      kicker: 'Converge Group',
                      title: group.name,
                      subtitle: group.subtitle,
                      logoUrl: settings.logoUrl,
                      variant: 'midnight',
                      compact: true,
                    }}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                    {group.name}
                  </h3>
                  {group.subtitle && (
                    <p className="text-xs font-medium text-[#8A6408] dark:text-[#E7C25A] mt-0.5">
                      {group.subtitle}
                    </p>
                  )}
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1 line-clamp-3">
                    {group.description}
                  </p>
                  <Link
                    to={`/ministries?join=${encodeURIComponent(group.name)}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1F3D] dark:text-white hover:text-[#8A6408] dark:hover:text-[#E7C25A] transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-6 sm:p-7 rounded-xl bg-[#0B1730] text-white flex flex-col justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#D4A42B]/20 text-[#E7C25A] flex items-center justify-center shrink-0 mt-0.5">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    Campus Fellowship Ministries
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">
                    Active Leaders Ablaze to Bless (ALAB) — God-centered student fellowships at Sorsogon State University (SorSU) and Sorsogon National High School (SNHS).
                  </p>
                </div>
              </div>
              <Link
                to="/ministries#campus-fellowship"
                className="self-start inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#D4A42B] text-[#080F1E] hover:bg-[#E7C25A] transition-colors whitespace-nowrap"
              >
                View Campus Fellowships
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 sm:p-7 rounded-xl bg-[#0B1730] text-white flex flex-col justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#D4A42B]/20 text-[#E7C25A] flex items-center justify-center shrink-0 mt-0.5">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    Social Media Ministry (SocMed)
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">
                    Serve in Camera, Scriptwriting, OBS Broadcast &amp; Lyrics Prompting, Graphic Design, Hosting, or Audio Mixing.
                  </p>
                </div>
              </div>
              <Link
                to="/ministries#socmed"
                className="self-start inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#D4A42B] text-[#080F1E] hover:bg-[#E7C25A] transition-colors whitespace-nowrap"
              >
                View SocMed Teams
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* G. Latest Announcements */}
      <section aria-labelledby="announcements-heading" className="py-16 lg:py-24 bg-[#F8F9FB] dark:bg-[#080F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
                October – December Announcements
              </p>
              <h2
                id="announcements-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F1F3D] dark:text-white"
              >
                Celebrating God’s Goodness Together
              </h2>
            </div>
            <Link
              to="/announcements"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1F3D] dark:text-[#E7C25A] hover:underline whitespace-nowrap shrink-0"
            >
              View All Announcements
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestAnnouncements.map((item) => (
              <AnnouncementCard
                key={item.id}
                announcement={item}
                logoUrl={settings.logoUrl}
                expandable={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* H. Upcoming Events */}
      <section aria-labelledby="upcoming-heading" className="py-16 lg:py-24 bg-white dark:bg-[#0B1529] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
                Church Calendar
              </p>
              <h2
                id="upcoming-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F1F3D] dark:text-white"
              >
                Upcoming Events
              </h2>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1F3D] dark:text-[#E7C25A] hover:underline whitespace-nowrap shrink-0"
            >
              Events & Past Activities
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8F9FB] dark:bg-[#0F1B33] px-6 py-12 text-center">
              <Calendar className="w-8 h-8 text-[#B8860B] dark:text-[#E7C25A] mx-auto mb-3" />
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1F3D] dark:text-white">
                NO UPCOMING EVENTS AS OF NOW.
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
                Stay connected with SBC CONVERGE for future gatherings, fellowships, and church activities.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/events?tab=past"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] transition-colors"
                >
                  View Past Church Activities
                </Link>
                <Link
                  to="/prayer-request"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-white dark:hover:bg-slate-800 transition-colors"
                >
                  Submit a Prayer Request
                </Link>
              </div>
            </div>
          ) : upcomingEvents.length === 1 ? (
            <article className="bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto min-h-[240px] overflow-hidden bg-[#0B1730]">
                <SafeMediaImage
                  src={upcomingEvents[0].coverImageUrl || upcomingEvents[0].photos[0]}
                  alt={upcomingEvents[0].title}
                  className="w-full h-full object-contain"
                  fallback={{
                    kicker: 'Upcoming Event',
                    title: upcomingEvents[0].title,
                    subtitle: upcomingEvents[0].description || upcomingEvents[0].dateLabel,
                    logoUrl: settings.logoUrl,
                    variant: 'gold',
                    compact: true,
                  }}
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                  {upcomingEvents[0].dateLabel}
                  {upcomingEvents[0].timeLabel ? ` · ${upcomingEvents[0].timeLabel}` : ''}
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white">
                  {upcomingEvents[0].title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base font-medium text-slate-700 dark:text-slate-200 leading-relaxed max-w-xl">
                  {upcomingEvents[0].description}
                </p>
                {upcomingEvents[0].location && (
                  <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {upcomingEvents[0].location}
                  </p>
                )}
                {upcomingEvents[0].title.toUpperCase().includes('SANDALI') && (
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      to="/sandali"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
                    >
                      Watch SANDALI 2023–2026 Highlights
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </article>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upcomingEvents.map((evt) => (
                <article
                  key={evt.id}
                  className="bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <SafeMediaImage
                      src={evt.coverImageUrl || evt.photos[0]}
                      alt={evt.title}
                      fallback={{
                        kicker: 'Upcoming Event',
                        title: evt.title,
                        subtitle: evt.dateLabel,
                        logoUrl: settings.logoUrl,
                        variant: 'gold',
                        compact: true,
                      }}
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs font-medium text-[#8A6408] dark:text-[#E7C25A]">
                      {evt.dateLabel}
                      {evt.timeLabel ? ` · ${evt.timeLabel}` : ''}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      {evt.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1 line-clamp-3">
                      {evt.description}
                    </p>
                    {evt.location && (
                      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {evt.location}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
