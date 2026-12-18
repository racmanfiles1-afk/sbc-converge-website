import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, Lock, Send } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { LIMITS } from '../types';
import { PageHeader } from '../components/PageHeader';

interface SubmittedReceipt {
  name: string;
  emailSent: boolean;
  emailConfigured: boolean;
}

export function PrayerRequestPage() {
  const { submitPrayerRequest } = useChurchData();

  const [message, setMessage] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  const lastSubmittedRef = useRef<string>('');

  const hasTypedMessage = message.trim().length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    const trimmedMessage = message.trim();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedMessage.length < 3) {
      setError('Please write a brief prayer request before sending.');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    const fingerprint = `${trimmedName}|${trimmedEmail}|${trimmedMessage}`;
    if (lastSubmittedRef.current === fingerprint) {
      setError('This prayer request was already sent. Please edit it if you have an additional request.');
      return;
    }

    // Silent honeypot filter for automated bots
    if (website.trim().length > 0) {
      setReceipt({ name: trimmedName, emailSent: false, emailConfigured: false });
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitPrayerRequest({
        fullName: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
        website,
      });
      lastSubmittedRef.current = fingerprint;
      setReceipt({
        name: trimmedName,
        emailSent: result.emailSent,
        emailConfigured: result.emailConfigured,
      });
      setMessage('');
      setFullName('');
      setEmail('');
    } catch (err) {
      let friendly = 'We could not send your prayer request right now. Please try again in a moment.';
      if (err instanceof Error && err.message && !err.message.startsWith('{')) {
        friendly = err.message;
      }
      setError(friendly);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        kicker="Prayer & Intercession"
        title="WE WOULD LOVE TO PRAY WITH YOU."
        subtitle="Share whatever is on your heart — a burden, a thanksgiving, a family need, or guidance. You are never alone in prayer."
      />

      <section className="py-12 lg:py-20 bg-[#F8F9FB] dark:bg-[#080F1E]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-10 lg:p-12">
            {receipt ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="text-center py-6"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white">
                  Thank You{receipt.name ? `, ${receipt.name}` : ''}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg mx-auto">
                  Your prayer request has been received privately and safely stored for our pastoral team to lift up in prayer.
                </p>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                  {receipt.emailSent
                    ? 'An email notification has also been delivered to the church pastoral inbox.'
                    : 'Automatic email forwarding is currently pending church setup, so your request is safely waiting inside the private pastoral dashboard.'}
                </p>

                <figure className="mt-8 py-5 px-6 border-y border-slate-200 dark:border-slate-800 max-w-lg mx-auto">
                  <blockquote className="font-serif italic text-lg text-[#0F1F3D] dark:text-slate-100">
                    “Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God.”
                  </blockquote>
                  <figcaption className="mt-2 text-xs tracking-[0.14em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                    Philippians 4:6 · ESV
                  </figcaption>
                </figure>

                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setError(null);
                  }}
                  className="mt-8 px-5 py-2.5 text-sm font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  Submit Another Prayer Request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-6">
                {/* Honeypot field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="prayer-website">Leave this blank</label>
                  <input
                    id="prayer-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <label
                      htmlFor="prayer-message"
                      className="block text-sm font-semibold text-[#0F1F3D] dark:text-white"
                    >
                      How can we pray for you?
                    </label>
                    <span className="text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                      {message.length} / {LIMITS.prayerMessage}
                    </span>
                  </div>
                  <textarea
                    id="prayer-message"
                    rows={6}
                    required
                    maxLength={LIMITS.prayerMessage}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Write your prayer request or praise report here…"
                    className="w-full px-4 py-3.5 text-sm sm:text-base leading-relaxed rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8F9FB] dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-y"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="prayer-name"
                      className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                    >
                      Full Name <span className="text-slate-400">(optional)</span>
                    </label>
                    <input
                      id="prayer-name"
                      type="text"
                      maxLength={LIMITS.fullName}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Leave blank to stay anonymous"
                      autoComplete="name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white placeholder:text-slate-400"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prayer-email"
                      className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                    >
                      Email Address <span className="text-slate-400">(optional)</span>
                    </label>
                    <input
                      id="prayer-email"
                      type="email"
                      maxLength={LIMITS.email}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="If you would like pastoral follow-up"
                      autoComplete="email"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs sm:text-sm text-rose-700 dark:text-rose-300"
                  >
                    {error}
                  </div>
                )}

                {/* Submit button appears smoothly once visitor begins typing */}
                <AnimatePresence initial={false}>
                  {hasTypedMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -4, height: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pt-1">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold tracking-wide uppercase rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors disabled:opacity-60"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Sending…
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              SEND PRAYER REQUEST
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-5 border-t border-slate-100 dark:border-slate-800 flex items-start gap-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  <Lock className="w-4 h-4 text-[#8A6408] dark:text-[#E7C25A] shrink-0 mt-0.5" />
                  <p>
                    Every prayer request is strictly private and confidential. Only authorized pastoral leadership and senior administrators can read what you share. Requests are never published on the website.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
