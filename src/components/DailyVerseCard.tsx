import { useEffect, useState } from 'react';
import { BookOpen, Check, Copy, Share2 } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { getDailyVerseIndex, getManilaDateKey, getManilaDisplayDate } from '../utils/helpers';

export function DailyVerseCard() {
  const { dailyVerses, showToast } = useChurchData();
  const [dateKey, setDateKey] = useState(() => getManilaDateKey());
  const [copied, setCopied] = useState(false);

  // Recheck Philippine Time every 30s so the verse flips automatically at 12:00 AM Asia/Manila
  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = getManilaDateKey();
      setDateKey((prev) => (prev === next ? prev : next));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!dailyVerses.length) return null;

  const index = getDailyVerseIndex(dateKey, dailyVerses.length);
  const verse = dailyVerses[index];
  const displayDate = getManilaDisplayDate(new Date());
  const formattedShare = `“${verse.text}” — ${verse.reference} (${verse.translation}) · SBC CONVERGE Daily Bible Verse`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedShare);
      setCopied(true);
      showToast('Daily Bible verse copied to clipboard.', 'success');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast('Unable to copy text in this browser.', 'error');
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `Daily Bible Verse — ${verse.reference}`,
          text: formattedShare,
          url: window.location.origin,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }
    await handleCopy();
  };

  return (
    <section aria-labelledby="daily-verse-heading" className="py-16 lg:py-20 bg-white dark:bg-[#0B1529] border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-[#8A6408] dark:text-[#E7C25A] tracking-[0.14em] uppercase mb-5">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span id="daily-verse-heading">Daily Bible Verse</span>
          </span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
          <span className="text-slate-500 dark:text-slate-400 tracking-normal normal-case font-normal">
            {displayDate} (Philippine Time)
          </span>
        </div>

        <div className="py-8 sm:py-10 border-y border-slate-200 dark:border-slate-800">
          <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-[34px] leading-[1.4] text-[#0F1F3D] dark:text-[#F1F4F9] text-balance max-w-3xl mx-auto">
            “{verse.text}”
          </blockquote>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-sm">
            <cite className="not-italic font-semibold text-[#0F1F3D] dark:text-white">
              {verse.reference}
            </cite>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
            <span className="text-slate-500 dark:text-slate-400">{verse.translation}</span>
            {verse.theme && (
              <>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                <span className="text-[#8A6408] dark:text-[#E7C25A]">{verse.theme}</span>
              </>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => void handleShare()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share Verse
          </button>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Text'}
          </button>
        </div>
      </div>
    </section>
  );
}
