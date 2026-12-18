import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ChevronDown, ChevronUp, Clock, ExternalLink, MapPin, Play } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { SANDALI_EVENTS } from '../data/seedData';
import { isSafeHref } from '../utils/helpers';
import { PageHeader } from '../components/PageHeader';
import { EditorialPlate } from '../components/EditorialPlate';
import { Lightbox } from '../components/Lightbox';

export function SandaliPage() {
  const { settings } = useChurchData();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems = useMemo(
    () =>
      SANDALI_EVENTS.map((evt) => ({
        url: evt.imageUrl,
        title: evt.title,
        caption: [evt.dateLabel, evt.timeLabel, evt.location].filter(Boolean).join(' · '),
        dateLabel: `SANDALI ${evt.year}`,
      })),
    []
  );

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <PageHeader
        kicker="Major Youth & Worship Event · Since 2023"
        title="SANDALI"
        subtitle="Revisit the powerful video highlights of SANDALI—SBC CONVERGE’s annual gathering bringing students and young people together to worship God and encounter His love."
      />

      {/* Upcoming SANDALI 2027 */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#0B1529] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0B1730] text-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto min-h-[220px]">
              <EditorialPlate
                kicker="Upcoming Event"
                title="SANDALI 2027"
                subtitle="THEME : TO BE ANNOUNCED"
                logoUrl={settings.logoUrl}
                variant="gold"
                compact
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E7C25A]">
                Upcoming Edition
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
                SANDALI 2027
              </h2>
              <p className="mt-2.5 text-sm sm:text-base font-semibold tracking-[0.12em] uppercase text-[#F0CE6B]">
                THEME : TO BE ANNOUNCED
              </p>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Stay tuned for official announcements regarding the theme, date, venue, and schedule of the next SANDALI gathering.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-lg bg-[#D4A42B] text-[#080F1E] hover:bg-[#E7C25A] transition-colors whitespace-nowrap"
                >
                  All Upcoming Events
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SANDALI 2023–2026 Highlights */}
      <section className="py-14 lg:py-22 bg-[#F8F9FB] dark:bg-[#080F1E]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
              Video Highlights · 2023 – 2026
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F1F3D] dark:text-white">
              Past SANDALI Gatherings
            </h2>
          </div>

          <div className="space-y-8">
            {SANDALI_EVENTS.map((evt, idx) => {
              const isLong = evt.description.length > 360;
              const isExpanded = Boolean(expandedIds[evt.id]);
              return (
                <article
                  key={evt.id}
                  className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-start"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View ${evt.title} poster full screen`}
                    className="lg:col-span-5 aspect-[4/3] w-full overflow-hidden bg-[#0B1730] group text-left"
                  >
                    <img
                      src={evt.imageUrl}
                      alt={evt.title}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#8A6408] dark:text-[#E7C25A]">
                          <Calendar className="w-3.5 h-3.5" />
                          {evt.dateLabel}
                        </span>
                        {evt.timeLabel && (
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            {evt.timeLabel}
                          </span>
                        )}
                        {evt.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {evt.location}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2.5 font-serif text-2xl sm:text-3xl font-semibold text-[#0F1F3D] dark:text-white leading-snug">
                        {evt.title}
                      </h3>

                      <div className="mt-4">
                        <p
                          className={`text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line ${
                            isLong && !isExpanded ? 'line-clamp-6' : ''
                          }`}
                        >
                          {evt.description}
                        </p>
                        {isLong && (
                          <button
                            type="button"
                            onClick={() => toggleExpanded(evt.id)}
                            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#8A6408] dark:text-[#E7C25A] hover:underline"
                          >
                            {isExpanded ? (
                              <>
                                Show less
                                <ChevronUp className="w-3.5 h-3.5" />
                              </>
                            ) : (
                              <>
                                Read full description
                                <ChevronDown className="w-3.5 h-3.5" />
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
                      {isSafeHref(evt.videoUrl) && (
                        <a
                          href={evt.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors whitespace-nowrap"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Watch Here</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="px-4 py-2.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        View Poster
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/events?tab=past"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1F3D] dark:text-[#E7C25A] hover:underline"
            >
              Browse All Past Church Activities
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          items={lightboxItems}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </div>
  );
}
