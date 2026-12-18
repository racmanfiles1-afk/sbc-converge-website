import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowDown, CheckCircle2, Clock, ExternalLink, Loader2 } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { SOCMED_TEAMS } from '../data/seedData';
import { LIMITS } from '../types';
import { isSafeHref, isSafeImageSrc } from '../utils/helpers';
import { PageHeader } from '../components/PageHeader';
import { SafeMediaImage } from '../components/EditorialPlate';
import { FacebookIcon, SocMedTeamIcon } from '../components/SocialIcons';

export function MinistriesPage() {
  const { ministries, settings, submitMinistryInterest, showToast } = useChurchData();
  const [searchParams] = useSearchParams();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [preferredMinistry, setPreferredMinistry] = useState('ACTIVE LEADERS ABLAZE TO BLESS (SorSU)');
  const [reason, setReason] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{ emailSent: boolean; emailConfigured: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const campusFellowships = ministries.filter((m) => m.groupType === 'Campus Fellowship');
  const convergeGroups = ministries.filter((m) => m.groupType === 'Converge Group');
  const otherMinistries = ministries.filter((m) => m.groupType === 'Other');

  const ministryOptions = [
    ...campusFellowships.map((m) => m.name),
    ...SOCMED_TEAMS.map((t) => `SocMed — ${t.name}`),
    ...convergeGroups.map((m) => m.name),
    ...otherMinistries.map((m) => m.name),
  ];

  useEffect(() => {
    const join = searchParams.get('join');
    if (join) {
      setPreferredMinistry(join);
      window.setTimeout(() => {
        document.getElementById('interest-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [searchParams]);

  const selectAndScroll = (name: string) => {
    setPreferredMinistry(name);
    setSubmitted(null);
    document.getElementById('interest-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    if (!fullName.trim() || !email.trim() || !contactNumber.trim() || !preferredMinistry || !reason.trim()) {
      setError('Please complete all required fields before submitting.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await submitMinistryInterest({
        fullName,
        email,
        contactNumber,
        preferredMinistry,
        reason,
        website,
      });
      setSubmitted(res);
      setFullName('');
      setEmail('');
      setContactNumber('');
      setReason('');
      showToast('Thank you! Your ministry interest has been submitted.', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to submit right now. Please try again.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        kicker="Ministries & Fellowships"
        title="FIND YOUR PLACE. SERVE WITH PURPOSE."
        subtitle="Every believer has been gifted by God to build up the church and bless our city. Explore our Campus Fellowship Ministries, Social Media Ministry teams, and Converge Groups."
      />

      {/* A. CAMPUS FELLOWSHIP MINISTRIES */}
      <section
        id="campus-fellowship"
        className="py-16 lg:py-24 bg-white dark:bg-[#0B1529] border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
              A. Student & Campus Outreach
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F1F3D] dark:text-white">
              CAMPUS FELLOWSHIP MINISTRIES
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Raising up faithful student leaders who love God and share His hope inside their schools. Our campus fellowships gather students for Scripture, prayer, and encouraging Christ-centered community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {campusFellowships.map((group) => {
              const hasFacebook = Boolean(group.facebookUrl && isSafeHref(group.facebookUrl));
              return (
                <article
                  key={group.id}
                  className="bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[#0B1730]">
                    <SafeMediaImage
                      src={group.imageUrl}
                      alt={group.name}
                      className="w-full h-full object-contain"
                      fallback={{
                        kicker: 'Campus Fellowship',
                        title: group.name,
                        subtitle: group.subtitle,
                        logoUrl: settings.logoUrl,
                        variant: 'navy',
                      }}
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col">
                    {group.subtitle && (
                      <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                        {group.subtitle}
                      </p>
                    )}
                    <h3 className="mt-1.5 font-serif text-2xl sm:text-[28px] font-semibold leading-snug text-[#0F1F3D] dark:text-white">
                      {group.name}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      {group.description}
                    </p>

                    {group.activities.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400 mb-2">
                          Activities
                        </p>
                        <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                          {group.activities.map((act, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span aria-hidden="true" className="text-[#B8860B] dark:text-[#E7C25A] mt-0.5">·</span>
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-auto pt-6">
                      <div className="pt-4 pb-5 border-t border-slate-200/80 dark:border-slate-800 space-y-2.5 text-xs sm:text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#B8860B] dark:text-[#E7C25A] shrink-0" />
                          {group.schedule ? (
                            <span className="font-medium text-slate-700 dark:text-slate-200">
                              {group.schedule}
                            </span>
                          ) : (
                            <span className="text-slate-500 dark:text-slate-400">
                              Schedule: To be announced
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <FacebookIcon className="w-4 h-4 text-[#B8860B] dark:text-[#E7C25A] shrink-0" />
                          {hasFacebook ? (
                            <a
                              href={group.facebookUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-medium text-[#0F1F3D] dark:text-[#E7C25A] hover:underline"
                            >
                              Visit Facebook Page
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <span className="text-slate-500 dark:text-slate-400">
                              Facebook Page: To be announced
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => selectAndScroll(group.name)}
                        className="px-4 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors whitespace-nowrap"
                      >
                        JOIN THIS MINISTRY
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* B. SOCMED MINISTRIES */}
      <section id="socmed" className="py-16 lg:py-24 bg-[#F8F9FB] dark:bg-[#080F1E] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
              B. Digital Outreach & Production
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F1F3D] dark:text-white">
              SOCMED MINISTRIES
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              The Social Media Ministry extends the reach of the gospel beyond our sanctuary walls—sharing Sunday worship livestreams, uplifting scripture, and the stories of what God is doing at SBC CONVERGE.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOCMED_TEAMS.map((team) => {
              const hasPhoto = Boolean(team.imageUrl && isSafeImageSrc(team.imageUrl));
              return (
                <article
                  key={team.id}
                  className="rounded-xl bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#0B1730]">
                    {hasPhoto ? (
                      <img
                        src={team.imageUrl}
                        alt={`${team.name} — SocMed Ministry`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full ${team.imageFit === 'contain' ? 'object-contain' : 'object-cover'}`}
                      />
                    ) : (
                      <div className="relative w-full h-full bg-gradient-to-br from-[#0B1730] via-[#102247] to-[#081225] flex flex-col items-center justify-center p-5 text-center select-none">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-3 border border-[#D4A42B]/25 rounded-sm"
                        />
                        <div className="w-11 h-11 rounded-lg bg-[#D4A42B]/15 text-[#E7C25A] flex items-center justify-center mb-2.5">
                          <SocMedTeamIcon icon={team.icon} className="w-5 h-5" />
                        </div>
                        <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#E7C25A]">
                          {team.role}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#8A6408] dark:text-[#E7C25A]">
                        <SocMedTeamIcon icon={team.icon} className="w-3.5 h-3.5 shrink-0" />
                        <span>{team.role}</span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                        {team.name}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {team.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectAndScroll(`SocMed — ${team.name}`)}
                      className="mt-5 self-start inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1F3D] dark:text-white hover:text-[#8A6408] dark:hover:text-[#E7C25A] transition-colors"
                    >
                      Join this team
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* C. CONVERGE GROUPS */}
      <section id="converge-groups" className="py-16 lg:py-24 bg-white dark:bg-[#0B1529]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
              C. Fellowship & Discipleship
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F1F3D] dark:text-white">
              CONVERGE GROUPS
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Life is meant to be walked together. Connect with a group in your season of life for encouragement, prayer, and genuine Christ-centered friendship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[...convergeGroups, ...otherMinistries].map((group) => (
              <article
                key={group.id}
                className="bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#0B1730]">
                  <SafeMediaImage
                    src={group.imageUrl}
                    alt={group.name}
                    className="w-full h-full object-contain"
                    fallback={{
                      kicker: group.groupType,
                      title: group.name,
                      subtitle: group.subtitle,
                      logoUrl: settings.logoUrl,
                      variant: 'navy',
                    }}
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <h3 className="font-serif text-3xl font-semibold text-[#0F1F3D] dark:text-white">
                    {group.name}
                  </h3>
                  {group.subtitle && (
                    <p className="text-sm font-medium text-[#8A6408] dark:text-[#E7C25A] mt-1">
                      {group.subtitle}
                    </p>
                  )}
                  <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {group.description}
                  </p>

                  {group.activities.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-semibold tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400 mb-2">
                        Activities
                      </p>
                      <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                        {group.activities.map((act, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-[#B8860B] dark:text-[#E7C25A] mt-0.5">·</span>
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-auto pt-5 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-col gap-1.5">
                      {group.schedule ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                          <Clock className="w-3.5 h-3.5 text-[#B8860B] dark:text-[#E7C25A]" />
                          {group.schedule}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Contact us for current schedule
                        </span>
                      )}
                      {group.facebookUrl && isSafeHref(group.facebookUrl) && (
                        <a
                          href={group.facebookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F1F3D] dark:text-[#E7C25A] hover:underline"
                        >
                          <FacebookIcon className="w-3.5 h-3.5 text-[#B8860B] dark:text-[#E7C25A]" />
                          Visit Facebook Page
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => selectAndScroll(group.name)}
                      className="px-4 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors whitespace-nowrap"
                    >
                      JOIN THIS MINISTRY
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. MINISTRY INTEREST FORM */}
      <section id="interest-form" className="py-16 lg:py-24 bg-[#F8F9FB] dark:bg-[#080F1E] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
              D. Get Involved
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white">
              ARE YOU INTERESTED IN JOINING OUR MINISTRIES?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
              Fill out the form below and our ministry leaders will joyfully connect with you.
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 text-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" />
              <h3 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                Interest Submitted Successfully
              </h3>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200 max-w-md mx-auto leading-relaxed">
                Thank you for stepping forward to serve with SBC CONVERGE! Your submission has been securely recorded for our ministry coordinators.
              </p>
              {submitted.emailSent ? (
                <p className="mt-2 text-xs text-emerald-800 dark:text-emerald-300">
                  A notification email has also been forwarded to the church office.
                </p>
              ) : (
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  Saved securely in the administrator dashboard (email forwarding awaits church email configuration).
                </p>
              )}
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="mt-6 px-5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-white dark:hover:bg-slate-800"
              >
                Submit Another Response
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => void handleSubmit(e)}
              className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 space-y-5"
            >
              {/* Honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="min-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="min-name"
                    type="text"
                    required
                    maxLength={LIMITS.fullName}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Juan Dela Cruz"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="min-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Email Address <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="min-email"
                    type="email"
                    required
                    maxLength={LIMITS.email}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="min-phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Contact Number <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="min-phone"
                    type="tel"
                    required
                    maxLength={LIMITS.contactNumber}
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="09XX XXX XXXX"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="min-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Preferred Ministry <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="min-select"
                    required
                    value={preferredMinistry}
                    onChange={(e) => setPreferredMinistry(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                  >
                    {!ministryOptions.includes(preferredMinistry) && (
                      <option value={preferredMinistry}>{preferredMinistry}</option>
                    )}
                    {ministryOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="min-reason" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Why are you interested in joining? <span className="text-rose-600">*</span>
                </label>
                <textarea
                  id="min-reason"
                  required
                  rows={4}
                  maxLength={LIMITS.reason}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Share a little about your heart to serve or connect..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-rose-600 dark:text-rose-400 font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors disabled:opacity-60"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {submitting ? 'Submitting…' : 'SUBMIT INTEREST'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
