import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Images, MapPin, Play } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { REGULAR_ACTIVITIES } from '../data/seedData';
import type { ChurchEvent } from '../types';
import { isSafeImageSrc } from '../utils/helpers';
import { PageHeader } from '../components/PageHeader';
import { SafeMediaImage } from '../components/EditorialPlate';
import { Lightbox } from '../components/Lightbox';
import type { LightboxItem } from '../components/Lightbox';

export function EventsPage() {
  const { events, settings } = useChurchData();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') === 'past' ? 'past' : 'upcoming';

  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const upcomingEvents = events
    .filter((e) => e.status === 'upcoming')
    .sort((a, b) => (a.eventDate || '').localeCompare(b.eventDate || ''));

  const pastEvents = events
    .filter((e) => e.status === 'past')
    .sort((a, b) => (b.eventDate || '').localeCompare(a.eventDate || ''));

  const openEventLightbox = (evt: ChurchEvent, startIndex = 0) => {
    const urls = [evt.coverImageUrl, ...evt.photos].filter((u, idx, arr) => isSafeImageSrc(u) && arr.indexOf(u) === idx);
    if (!urls.length) return;
    setLightboxItems(
      urls.map((url) => ({
        url,
        title: evt.title,
        caption: evt.description,
        dateLabel: evt.dateLabel,
      }))
    );
    setLightboxIndex(Math.min(startIndex, urls.length - 1));
  };

  const setTab = (tab: 'upcoming' | 'past') => {
    setSearchParams(tab === 'past' ? { tab: 'past' } : {});
  };

  return (
    <div>
      <PageHeader
        kicker="Events & Activities"
        title="Gatherings & Church Life"
        subtitle="Stay updated on upcoming gatherings and revisit the cherished fellowships, celebrations, and trainings of SBC CONVERGE."
      />

      <section className="py-12 lg:py-20 bg-[#F8F9FB] dark:bg-[#080F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Tabs */}
          <div className="flex items-center gap-6 border-b border-slate-200 dark:border-slate-800 mb-10" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'upcoming'}
              onClick={() => setTab('upcoming')}
              className={`pb-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'upcoming'
                  ? 'border-[#0F1F3D] text-[#0F1F3D] dark:border-[#E7C25A] dark:text-[#E7C25A]'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0F1F3D] dark:hover:text-white'
              }`}
            >
              Upcoming Events ({upcomingEvents.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'past'}
              onClick={() => setTab('past')}
              className={`pb-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'past'
                  ? 'border-[#0F1F3D] text-[#0F1F3D] dark:border-[#E7C25A] dark:text-[#E7C25A]'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0F1F3D] dark:hover:text-white'
              }`}
            >
              Past Church Activities ({pastEvents.length})
            </button>
          </div>

          {activeTab === 'upcoming' ? (
            upcomingEvents.length === 0 ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1B33] px-6 py-16 text-center max-w-3xl mx-auto">
                <Calendar className="w-9 h-9 text-[#B8860B] dark:text-[#E7C25A] mx-auto mb-4" />
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white">
                  NO UPCOMING EVENTS AS OF NOW.
                </h2>
                <p className="mt-3 text-base text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
                  Stay connected with SBC CONVERGE for future gatherings, fellowships, and church activities.
                </p>
                <button
                  type="button"
                  onClick={() => setTab('past')}
                  className="mt-7 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] transition-colors"
                >
                  Browse Past Church Activities
                </button>
              </div>
            ) : upcomingEvents.length === 1 ? (
              (() => {
                const evt = upcomingEvents[0];
                const realPhotos = [evt.coverImageUrl, ...evt.photos].filter(isSafeImageSrc);
                return (
                  <article className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <button
                      type="button"
                      onClick={() => openEventLightbox(evt, 0)}
                      disabled={!realPhotos.length}
                      className="lg:col-span-5 aspect-[16/10] lg:aspect-auto min-h-[240px] w-full overflow-hidden text-left disabled:cursor-default bg-[#0B1730]"
                    >
                      <SafeMediaImage
                        src={realPhotos[0]}
                        alt={evt.title}
                        className="w-full h-full object-contain"
                        fallback={{
                          kicker: 'Upcoming Event',
                          title: evt.title,
                          subtitle: evt.description || evt.dateLabel,
                          logoUrl: settings.logoUrl,
                          variant: 'gold',
                          compact: true,
                        }}
                      />
                    </button>
                    <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
                      <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                        {evt.dateLabel}
                        {evt.timeLabel ? ` · ${evt.timeLabel}` : ''}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white">
                        {evt.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base font-medium text-slate-700 dark:text-slate-200 leading-relaxed max-w-xl">
                        {evt.description}
                      </p>
                      {evt.location && (
                        <p className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {evt.location}
                        </p>
                      )}
                      {evt.title.toUpperCase().includes('SANDALI') && (
                        <div className="mt-6">
                          <Link
                            to="/sandali"
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>View SANDALI 2023–2026 Highlights</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })()
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingEvents.map((evt) => {
                  const realPhotos = [evt.coverImageUrl, ...evt.photos].filter(isSafeImageSrc);
                  return (
                    <article
                      key={evt.id}
                      className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => openEventLightbox(evt, 0)}
                        disabled={!realPhotos.length}
                        className="aspect-[16/10] w-full overflow-hidden text-left disabled:cursor-default bg-[#0B1730]"
                      >
                        <SafeMediaImage
                          src={realPhotos[0]}
                          alt={evt.title}
                          className="w-full h-full object-contain"
                          fallback={{
                            kicker: 'Upcoming Event',
                            title: evt.title,
                            subtitle: evt.dateLabel,
                            logoUrl: settings.logoUrl,
                            variant: 'gold',
                            compact: true,
                          }}
                        />
                      </button>
                      <div className="p-6 flex-1 flex flex-col">
                        <p className="text-xs font-medium text-[#8A6408] dark:text-[#E7C25A]">
                          {evt.dateLabel}
                          {evt.timeLabel ? ` · ${evt.timeLabel}` : ''}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                          {evt.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                          {evt.description}
                        </p>
                        {evt.location && (
                          <p className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {evt.location}
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )
          ) : (
            <div className="space-y-8">
              {pastEvents.map((evt, idx) => {
                const uniquePhotos = [evt.coverImageUrl, ...evt.photos].filter(
                  (u, i, arr) => isSafeImageSrc(u) && arr.indexOf(u) === i
                );
                return (
                  <article
                    key={evt.id}
                    className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                  >
                    <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto min-h-[240px] relative bg-[#0B1730] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => openEventLightbox(evt, 0)}
                        disabled={!uniquePhotos.length}
                        className="w-full h-full block text-left disabled:cursor-default group"
                      >
                        <SafeMediaImage
                          src={uniquePhotos[0]}
                          alt={evt.title}
                          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                          fallback={{
                            kicker: `Archive · 0${idx + 1}`,
                            title: evt.title,
                            subtitle: evt.location || 'SBC CONVERGE',
                            logoUrl: settings.logoUrl,
                            variant: idx % 2 === 0 ? 'navy' : 'midnight',
                            compact: true,
                          }}
                        />
                      </button>
                    </div>

                    <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-medium text-[#8A6408] dark:text-[#E7C25A]">
                            {evt.dateLabel || 'Past Church Activity'}
                          </span>
                          {evt.location && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{evt.location}</span>
                            </>
                          )}
                          {uniquePhotos.length > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {uniquePhotos.length} {uniquePhotos.length === 1 ? 'photo' : 'photos'}
                              </span>
                            </>
                          )}
                        </div>

                        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D] dark:text-white">
                          {evt.title}
                        </h2>
                        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                          {evt.description}
                        </p>
                      </div>

                      {uniquePhotos.length > 0 ? (
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          {uniquePhotos.slice(0, 4).map((url, pIdx) => (
                            <button
                              key={url}
                              type="button"
                              onClick={() => openEventLightbox(evt, pIdx)}
                              className="w-16 h-16 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 hover:opacity-90 transition-opacity"
                              aria-label={`View photo ${pIdx + 1} of ${evt.title}`}
                            >
                              <img
                                src={url}
                                alt={`${evt.title} photo ${pIdx + 1}`}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => openEventLightbox(evt, 0)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
                          >
                            <Images className="w-3.5 h-3.5" />
                            View Photos
                          </button>
                        </div>
                      ) : (
                        <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
                          Event photographs can be added anytime by administrators.
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* SANDALI Highlights Banner */}
          <div className="mt-12 p-6 sm:p-8 rounded-xl bg-[#0B1730] text-white flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E7C25A]">
                Annual Youth & Worship Encounter · 2023 – 2027
              </p>
              <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-white">
                SANDALI Video Highlights & Archive
              </h2>
              <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
                Watch the official highlight videos from SANDALI 2023 (Sugatan Ka Ba?), 2024 (May Tayo Ba?), 2025 (Campus RAVEvolution), and 2026 (Organic Encounter).
              </p>
            </div>
            <Link
              to="/sandali"
              className="self-start md:self-center inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-lg bg-[#D4A42B] text-[#080F1E] hover:bg-[#E7C25A] transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Open SANDALI Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Regular Church Activities */}
      <section className="py-16 bg-white dark:bg-[#0B1529] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-[#0F1F3D] dark:text-white mb-8">
            Regular Church Activities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REGULAR_ACTIVITIES.map((act) => (
              <div
                key={act.id}
                className="p-5 rounded-xl bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800"
              >
                <p className="text-xs font-medium text-[#8A6408] dark:text-[#E7C25A]">{act.accentLabel}</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
                  {act.name}
                </h3>
                {act.schedule ? (
                  <p className="mt-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#B8860B] dark:text-[#E7C25A]" />
                    {act.schedule}
                  </p>
                ) : (
                  <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                    Schedule announced by the church
                  </p>
                )}
                {act.location && (
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {act.location}
                  </p>
                )}
              </div>
            ))}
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
