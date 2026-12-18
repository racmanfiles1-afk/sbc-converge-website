import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Check, Search, Share2, User } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { PageHeader } from '../components/PageHeader';

const DEVOTIONAL_NOTES_FORMAT = [
  { label: 'TIME', hint: '(Time you started)' },
  { label: 'TEXT', hint: '(Bible verse or passage)' },
  { label: 'TITLE', hint: '(A title based on the message of the Word)' },
  {
    label: "GOD'S CHARACTER / INTENT OF THE WORD",
    hint: "(What does the passage reveal about God's character, and what is His message?)",
  },
  {
    label: 'REFLECTION',
    hint: '(What lesson can you learn, and how can you apply it starting today?)',
  },
  { label: 'PRAYER', hint: '(Your personal conversation with God)' },
];

export function DevotionalsPage() {
  const { devotionals, settings, showToast } = useChurchData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const readerRef = useRef<HTMLElement | null>(null);

  const published = useMemo(
    () => devotionals.filter((d) => d.status === 'published'),
    [devotionals]
  );

  const selectedId = searchParams.get('id') || published[0]?.id || '';

  const selected = useMemo(
    () => published.find((d) => d.id === selectedId) || published[0] || null,
    [published, selectedId]
  );

  useEffect(() => {
    if (selected && searchParams.get('id') && searchParams.get('id') !== selected.id) {
      setSearchParams({ id: selected.id }, { replace: true });
    }
  }, [searchParams, selected, setSearchParams]);

  const archiveFiltered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return published;
    return published.filter((item) => {
      const hay = `${item.title} ${item.bibleReference} ${item.bibleVerse} ${item.author} ${item.dateLabel} ${item.reflection}`.toLowerCase();
      return hay.includes(q);
    });
  }, [published, query]);

  const handleSelect = (id: string) => {
    setSearchParams({ id });
    if (window.innerWidth < 1024 && readerRef.current) {
      readerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleShare = async () => {
    if (!selected) return;
    const url = `${window.location.origin}/devotionals?id=${encodeURIComponent(selected.id)}`;
    const text = `${selected.title} (${selected.bibleReference}) — ${settings.churchName}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: selected.title, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      showToast('Devotional link copied to clipboard.', 'success');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        showToast('Devotional link copied to clipboard.', 'success');
        window.setTimeout(() => setCopied(false), 2500);
      } catch {
        showToast('Unable to share from this browser.', 'info');
      }
    }
  };

  return (
    <div>
      <PageHeader
        kicker="Devotionals & Reflections"
        title="QUIET TIME WITH GOD."
        subtitle="A Daily Devotion: Learning How to Talk to God Through His Word"
      />

      {/* Quiet Time With God Guide + Sunday Service Word */}
      <section className="py-12 lg:py-20 bg-[#F8F9FB] dark:bg-[#080F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Main Column: Quiet Time With God Guide */}
            <article className="lg:col-span-8 bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-10 lg:p-12 space-y-10">
              <header className="pb-8 border-b border-slate-200 dark:border-slate-800">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                  Daily Devotional Guide
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] text-[#0F1F3D] dark:text-white">
                  QUIET TIME WITH GOD
                </h2>
                <p className="mt-3 font-serif italic text-lg sm:text-xl text-slate-600 dark:text-slate-300">
                  A Daily Devotion: Learning How to Talk to God Through His Word
                </p>
              </header>

              {/* Task Description */}
              <div className="space-y-4">
                <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] font-sans">
                  Task Description:
                </h3>
                <p className="text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.85]">
                  Quiet Time with God is a daily devotional activity that teaches us how to build a personal relationship with God through reading His Word, understanding His character, reflecting on His teachings, and communicating with Him through prayer.
                </p>
                <p className="text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.85]">
                  This activity will serve as a simple tutorial on how to spend time with God every day. It is not just about reading the Bible but also about understanding His message and applying it to our daily lives.
                </p>
              </div>

              {/* Step-by-Step Guide */}
              <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1F3D] dark:text-white">
                  STEP-BY-STEP GUIDE
                </h3>

                <ol className="space-y-7">
                  <li className="space-y-2.5">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      <span className="text-[#8A6408] dark:text-[#E7C25A] mr-2 tabular-nums">1.</span>
                      Prepare Your Materials
                    </h4>
                    <div className="pl-0 sm:pl-6 space-y-2 text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.8]">
                      <p>Find and prepare the following:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Bible</li>
                        <li>Notebook</li>
                        <li>Pen</li>
                      </ul>
                    </div>
                  </li>

                  <li className="space-y-2">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      <span className="text-[#8A6408] dark:text-[#E7C25A] mr-2 tabular-nums">2.</span>
                      Find a Quiet Place
                    </h4>
                    <p className="pl-0 sm:pl-6 text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.8]">
                      Choose a peaceful space where you can concentrate without distractions. Give yourself time to focus on God's Word.
                    </p>
                  </li>

                  <li className="space-y-2">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      <span className="text-[#8A6408] dark:text-[#E7C25A] mr-2 tabular-nums">3.</span>
                      Start With a Prayer
                    </h4>
                    <p className="pl-0 sm:pl-6 text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.8]">
                      Before reading, begin with a short prayer. Ask God to guide your thoughts, open your heart, and help you understand His message through the Holy Spirit.
                    </p>
                  </li>

                  <li className="space-y-3">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      <span className="text-[#8A6408] dark:text-[#E7C25A] mr-2 tabular-nums">4.</span>
                      Prepare Your Devotional Notes
                    </h4>
                    <div className="pl-0 sm:pl-6 space-y-3">
                      <p className="text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.8]">
                        On your notebook, follow this format:
                      </p>
                      <dl className="p-5 sm:p-6 rounded-xl bg-[#F8F9FB] dark:bg-[#0B1529] border border-slate-200 dark:border-slate-800 space-y-3">
                        {DEVOTIONAL_NOTES_FORMAT.map((row) => (
                          <div key={row.label} className="text-sm sm:text-[15px] leading-relaxed">
                            <dt className="inline font-semibold tracking-wide text-[#0F1F3D] dark:text-[#E7C25A]">
                              {row.label}:{' '}
                            </dt>
                            <dd className="inline text-slate-600 dark:text-slate-300">{row.hint}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </li>

                  <li className="space-y-2">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      <span className="text-[#8A6408] dark:text-[#E7C25A] mr-2 tabular-nums">5.</span>
                      End It With a Prayer
                    </h4>
                  </li>
                </ol>
              </div>

              {/* How to Start Your Daily Devotion */}
              <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1F3D] dark:text-white">
                  HOW TO START YOUR DAILY DEVOTION
                </h3>

                <ol className="space-y-7">
                  <li className="space-y-2.5">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      <span className="text-[#8A6408] dark:text-[#E7C25A] mr-2 tabular-nums">1.</span>
                      Begin with the Book of John.
                    </h4>
                    <div className="pl-0 sm:pl-6 space-y-3 text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.8]">
                      <p>
                        Our starting point will be the Gospel of John because it focuses on Jesus Christ, His identity, His teachings, His miracles, and His love for us.
                      </p>
                      <p>
                        We will start with John before proceeding to the Book of Matthew. Further explanations and instructions will be provided as we continue.
                      </p>
                    </div>
                  </li>

                  <li className="space-y-2">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      <span className="text-[#8A6408] dark:text-[#E7C25A] mr-2 tabular-nums">2.</span>
                      Write the Time and Read the Word.
                    </h4>
                    <p className="pl-0 sm:pl-6 text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.8]">
                      Before you begin reading, write down the time you started. Read your assigned Bible passage carefully and write the corresponding text in your notebook.
                    </p>
                  </li>

                  <li className="space-y-2.5">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      <span className="text-[#8A6408] dark:text-[#E7C25A] mr-2 tabular-nums">3.</span>
                      Understand God's Character and Intent.
                    </h4>
                    <div className="pl-0 sm:pl-6 space-y-2.5 text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.8]">
                      <p>
                        Allow the Holy Spirit to guide you as you discover what the passage reveals about God's character, His intentions, and the message He wants us to understand.
                      </p>
                      <p className="font-medium text-[#0F1F3D] dark:text-white">Ask yourself:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>What does this passage tell me about God?</li>
                        <li>What is God teaching me through His Word?</li>
                        <li>What lesson should I understand from this passage?</li>
                      </ul>
                    </div>
                  </li>

                  <li className="space-y-2.5">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      <span className="text-[#8A6408] dark:text-[#E7C25A] mr-2 tabular-nums">4.</span>
                      Write Your Reflection and Application.
                    </h4>
                    <div className="pl-0 sm:pl-6 space-y-3 text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.8]">
                      <p>
                        After understanding the message, write a personal reflection about how you can apply it to your daily life.
                      </p>
                      <p className="font-medium text-[#0F1F3D] dark:text-white">For example:</p>
                      <div className="border-l-2 border-[#B8860B] dark:border-[#E7C25A] pl-4 py-1 space-y-1.5 text-slate-700 dark:text-slate-200 bg-[#F8F9FB]/80 dark:bg-[#0B1529]/60 rounded-r-lg pr-4">
                        <p>
                          <span className="font-semibold text-[#0F1F3D] dark:text-white">The Word says:</span>{' '}
                          <span className="italic">"Thou shalt not lie."</span>
                        </p>
                        <p>
                          <span className="font-semibold text-[#0F1F3D] dark:text-white">Application:</span>{' '}
                          I'll do my best to be honest in everything I say and do.
                        </p>
                      </div>
                      <p>
                        Remember, your reflection should not only explain what you learned but also show how you intend to practice it starting today.
                      </p>
                    </div>
                  </li>

                  <li className="space-y-2">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      <span className="text-[#8A6408] dark:text-[#E7C25A] mr-2 tabular-nums">5.</span>
                      Create Your Own Title.
                    </h4>
                    <p className="pl-0 sm:pl-6 text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.8]">
                      After completing your reflection, think of a title that represents the main message or intention of the passage. It is your own interpretation, so choose a title that best describes what you learned.
                    </p>
                  </li>

                  <li className="space-y-2">
                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      <span className="text-[#8A6408] dark:text-[#E7C25A] mr-2 tabular-nums">6.</span>
                      End With a Prayer.
                    </h4>
                    <p className="pl-0 sm:pl-6 text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.8]">
                      Finish your devotion by writing a personal prayer. Talk to God about what you learned, thank Him for His guidance, and ask for strength to apply His Word in your everyday life.
                    </p>
                  </li>
                </ol>
              </div>

              {/* Your Daily Reminder */}
              <div className="p-6 sm:p-9 rounded-xl bg-[#0B1730] text-white border border-[#D4A42B]/30 space-y-4">
                <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E7C25A] font-sans">
                  YOUR DAILY REMINDER
                </h3>
                <p className="text-[15px] sm:text-base text-slate-200 leading-[1.85]">
                  Quiet Time is not a competition. You don't need to rush or finish everything quickly. What matters is that you sincerely give time to God, understand His Word, and allow His teachings to become part of your daily life.
                </p>
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#E7C25A] leading-snug">
                  Congratulations! You've completed your first Quiet Time with God!
                </p>
                <p className="text-[15px] sm:text-base text-slate-200 leading-[1.85]">
                  Do it again tomorrow. Make it a daily habit, because building a relationship with God is not a one-day activity. It is a journey of knowing Him, listening to Him, and growing in faith every single day.
                </p>
                <p className="pt-4 border-t border-[#D4A42B]/30 font-serif italic text-lg sm:text-xl text-white">
                  Make time for God, and let His Word guide your life.
                </p>
              </div>
            </article>

            {/* Side Column: Sunday Service Word */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1B33]">
                <div className="bg-[#0B1730] text-white px-6 py-6 border-b border-[#D4A42B]/30">
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E7C25A]">
                    Last Sunday’s Message
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold leading-tight text-white">
                    Sunday Service Word
                  </h2>
                </div>

                <div className="p-6">
                  <dl className="divide-y divide-slate-100 dark:divide-slate-800">
                    <div className="pb-4 flex items-start gap-3">
                      <BookOpen className="w-4 h-4 text-[#8A6408] dark:text-[#E7C25A] shrink-0 mt-1" />
                      <div>
                        <dt className="text-xs font-semibold tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400">
                          Topic
                        </dt>
                        <dd className="mt-1 font-serif text-xl font-semibold text-slate-500 dark:text-slate-400 italic">
                          TBA
                        </dd>
                      </div>
                    </div>

                    <div className="py-4 flex items-start gap-3">
                      <Calendar className="w-4 h-4 text-[#8A6408] dark:text-[#E7C25A] shrink-0 mt-1" />
                      <div>
                        <dt className="text-xs font-semibold tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400">
                          Date
                        </dt>
                        <dd className="mt-1 font-serif text-xl font-semibold text-slate-500 dark:text-slate-400 italic">
                          TBA
                        </dd>
                      </div>
                    </div>

                    <div className="pt-4 flex items-start gap-3">
                      <User className="w-4 h-4 text-[#8A6408] dark:text-[#E7C25A] shrink-0 mt-1" />
                      <div>
                        <dt className="text-xs font-semibold tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400">
                          Preacher
                        </dt>
                        <dd className="mt-1 font-serif text-xl font-semibold text-slate-500 dark:text-slate-400 italic">
                          TBA
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <p className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Last Sunday’s topic, date, and preacher will be updated here soon.
                  </p>

                  <Link
                    to="/preaching"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#0F1F3D] dark:text-[#E7C25A] hover:underline"
                  >
                    <span>Watch Sunday Preaching</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Published Devotionals & Archive */}
      <section className="py-14 lg:py-20 bg-white dark:bg-[#0B1529] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
              Scripture Reflections
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white">
              Church Devotionals
            </h2>
          </div>

          {!selected ? (
            <div className="max-w-xl mx-auto py-16 px-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8F9FB] dark:bg-[#0F1B33] text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                No Devotionals Published Yet
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Check back soon for new reflections from our pastors and church leaders.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Featured reading pane */}
              <article
                ref={readerRef}
                className="lg:col-span-8 bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-10 lg:p-12 scroll-mt-24"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium tracking-[0.14em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                      {selected.dateLabel}
                    </span>
                    {selected.author && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{selected.author}</span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleShare()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5" />
                    )}
                    {copied ? 'Copied' : 'Share'}
                  </button>
                </div>

                <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] text-[#0F1F3D] dark:text-white">
                  {selected.title}
                </h2>

                {/* Scripture passage */}
                <figure className="mt-8 py-7 px-6 sm:px-9 rounded-xl bg-[#0B1730] text-white border border-[#D4A42B]/30 text-center">
                  <blockquote className="font-serif italic text-xl sm:text-2xl leading-relaxed text-white">
                    “{selected.bibleVerse}”
                  </blockquote>
                  <figcaption className="mt-3 text-xs font-medium tracking-[0.16em] uppercase text-[#E7C25A]">
                    {selected.bibleReference}
                    {selected.translation ? ` · ${selected.translation}` : ''}
                  </figcaption>
                </figure>

                {/* Reflection */}
                <div className="mt-9">
                  <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] font-sans mb-3">
                    Reflection
                  </h3>
                  <div className="text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.85] whitespace-pre-line">
                    {selected.reflection}
                  </div>
                </div>

                {/* Practical Application */}
                <div className="mt-9 pt-8 border-t border-slate-200 dark:border-slate-800">
                  <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] font-sans mb-3">
                    Practical Application
                  </h3>
                  <p className="text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.8] whitespace-pre-line">
                    {selected.application}
                  </p>
                </div>

                {/* Prayer */}
                <div className="mt-9 p-6 sm:p-8 rounded-xl bg-white dark:bg-[#0B1529] border border-slate-200 dark:border-slate-800">
                  <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] font-sans mb-2.5">
                    Prayer
                  </h3>
                  <p className="font-serif italic text-lg sm:text-xl text-[#0F1F3D] dark:text-slate-100 leading-relaxed whitespace-pre-line">
                    {selected.prayer}
                  </p>
                </div>
              </article>

              {/* Searchable archive sidebar */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
                <div className="bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
                  <div className="flex items-baseline justify-between gap-3 mb-4">
                    <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      Devotional Archive
                    </h2>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {published.length}
                    </span>
                  </div>

                  <div className="relative mb-4">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search devotionals or Scripture…"
                      aria-label="Search devotionals"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                    />
                  </div>

                  {archiveFiltered.length === 0 ? (
                    <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                      No devotionals match “{query}”.
                    </p>
                  ) : (
                    <ul className="divide-y divide-slate-100 dark:divide-slate-800 -mx-2">
                      {archiveFiltered.map((item) => {
                        const isActive = item.id === selected.id;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => handleSelect(item.id)}
                              className={`w-full text-left px-3 py-3.5 rounded-lg transition-colors ${
                                isActive
                                  ? 'bg-[#0F1F3D] text-white dark:bg-[#1A2F57]'
                                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-[#0F1F3D] dark:text-slate-100'
                              }`}
                            >
                              <p
                                className={`text-[11px] font-medium ${
                                  isActive
                                    ? 'text-[#E7C25A]'
                                    : 'text-[#8A6408] dark:text-[#E7C25A]'
                                }`}
                              >
                                {item.dateLabel} · {item.bibleReference}
                              </p>
                              <p className="mt-1 font-serif text-lg font-semibold leading-snug">
                                {item.title}
                              </p>
                              {item.author && (
                                <p
                                  className={`mt-1 text-xs ${
                                    isActive ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                                  }`}
                                >
                                  {item.author}
                                </p>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
