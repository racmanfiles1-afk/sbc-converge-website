import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mail, MapPin, Phone, User } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { CHURCH_MAP_QUERY, REGULAR_ACTIVITIES } from '../data/seedData';
import { isSafeHref, isSafeImageSrc } from '../utils/helpers';
import { PageHeader } from '../components/PageHeader';
import { ChurchMap } from '../components/ChurchMap';
import { FacebookIcon } from '../components/SocialIcons';

export function ContactPage() {
  const { settings } = useChurchData();

  const socialPages = [
    {
      name: 'The Convergence',
      description: 'Official Facebook page & church community updates',
      url: settings.theConvergenceUrl,
    },
    {
      name: 'Ignite Worship',
      description: 'Worship ministry & Sunday worship moments',
      url: settings.igniteWorshipUrl,
    },
    {
      name: 'KTopia',
      description: 'Children’s ministry updates and activities',
      url: settings.ktopiaUrl,
    },
  ].filter((item) => isSafeHref(item.url));

  const hasPastorPhoto = isSafeImageSrc(settings.pastorPhotoUrl);

  return (
    <div>
      <PageHeader
        kicker="Visit & Connect"
        title="Contact Us"
        subtitle="We would love to welcome you in person at SBC CONVERGE in Sorsogon City or connect with you through our church pages."
      />

      {/* Map + Details */}
      <section className="py-12 lg:py-20 bg-[#F8F9FB] dark:bg-[#080F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Interactive Google Map */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
                Find Our Church
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white mb-2">
                {settings.churchName}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#8A6408] dark:text-[#E7C25A] shrink-0" />
                <span>{settings.locationText}</span>
              </p>
              <ChurchMap queryText={CHURCH_MAP_QUERY} />
            </div>

            {/* Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              {/* Church Location & Direct Contact */}
              <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 space-y-5">
                <h3 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                  Church Information
                </h3>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#8A6408] dark:text-[#E7C25A] shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#0F1F3D] dark:text-white">Address</p>
                      <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                        {settings.churchName}
                        <br />
                        {settings.locationText}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Baptist · Established 1998
                      </p>
                    </div>
                  </div>

                  {settings.contactEmail && (
                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#8A6408] dark:text-[#E7C25A] shrink-0 mt-1" />
                      <div>
                        <p className="font-medium text-[#0F1F3D] dark:text-white">Email</p>
                        <a
                          href={`mailto:${settings.contactEmail}`}
                          className="text-slate-600 dark:text-slate-300 hover:text-[#8A6408] dark:hover:text-[#E7C25A] transition-colors break-all"
                        >
                          {settings.contactEmail}
                        </a>
                      </div>
                    </div>
                  )}

                  {settings.contactPhone && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#8A6408] dark:text-[#E7C25A] shrink-0 mt-1" />
                      <div>
                        <p className="font-medium text-[#0F1F3D] dark:text-white">Phone</p>
                        <a
                          href={`tel:${settings.contactPhone.replace(/[^\d+]/g, '')}`}
                          className="text-slate-600 dark:text-slate-300 hover:text-[#8A6408] dark:hover:text-[#E7C25A] transition-colors tabular-nums"
                        >
                          {settings.contactPhone}
                        </a>
                      </div>
                    </div>
                  )}

                  {!settings.contactEmail && !settings.contactPhone && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                      Reach out to us through our official Facebook pages below, submit a private{' '}
                      <Link
                        to="/prayer-request"
                        className="text-[#8A6408] dark:text-[#E7C25A] underline underline-offset-2"
                      >
                        prayer request
                      </Link>
                      , or visit us at Baribag, Bibincahan, Sorsogon City.
                    </p>
                  )}
                </div>
              </div>

              {/* Lead Pastor */}
              <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-3">
                  Pastoral Leadership
                </p>
                <div className="flex items-center gap-4">
                  {hasPastorPhoto ? (
                    <img
                      src={settings.pastorPhotoUrl}
                      alt={settings.pastorName}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-full object-cover object-[48%_35%] ring-2 ring-[#D4A42B]/50 shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-[#0F1F3D] text-[#E7C25A] flex items-center justify-center shrink-0 ring-2 ring-[#D4A42B]/40">
                      <User className="w-7 h-7" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white leading-tight">
                      {settings.pastorName}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {settings.pastorTitle}
                    </p>
                    {isSafeHref(settings.pastorFacebookUrl) && (
                      <a
                        href={settings.pastorFacebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#0F1F3D] dark:text-[#E7C25A] hover:underline"
                      >
                        <FacebookIcon className="w-3.5 h-3.5" />
                        Facebook Profile
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Official Social Media Pages */}
              <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white mb-4">
                  Connect on Facebook
                </h3>
                <ul className="divide-y divide-slate-100 dark:divide-slate-800 -mx-2">
                  {socialPages.map((page) => (
                    <li key={page.name}>
                      <a
                        href={page.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 px-2 py-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors group"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <FacebookIcon className="w-4 h-4 text-[#0F1F3D] dark:text-[#E7C25A] shrink-0 mt-1" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0F1F3D] dark:text-white group-hover:text-[#8A6408] dark:group-hover:text-[#E7C25A] transition-colors">
                              {page.name}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {page.description}
                            </p>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regular Church Activities */}
      <section className="py-12 lg:py-20 bg-white dark:bg-[#0B1529] border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                Gather With Us
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white">
                Regular Church Activities
              </h2>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1F3D] dark:text-[#E7C25A] hover:underline whitespace-nowrap"
            >
              View Events & Past Activities
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REGULAR_ACTIVITIES.map((activity) => (
              <div
                key={activity.id}
                className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8F9FB] dark:bg-[#0F1B33] flex flex-col"
              >
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                  {activity.accentLabel}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                  {activity.name}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                  {activity.description}
                </p>
                <div className="mt-4 pt-3.5 border-t border-slate-200 dark:border-slate-700/70 text-xs text-slate-500 dark:text-slate-400">
                  {activity.schedule ? (
                    <p className="font-medium text-[#0F1F3D] dark:text-slate-200">
                      {activity.schedule}
                      {activity.location ? ` · ${activity.location}` : ''}
                    </p>
                  ) : (
                    <p className="italic">
                      Schedule announced on our official Facebook page.
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
