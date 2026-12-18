import { useMemo, useState } from 'react';
import { Calendar, Camera, ExternalLink, Search, Video } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import type { SermonMediaType } from '../types';
import { isSafeHref, isSafeImageSrc } from '../utils/helpers';
import { PageHeader } from '../components/PageHeader';
import { FacebookVideoFrame } from '../components/FacebookVideoFrame';
import { SafeMediaImage } from '../components/EditorialPlate';
import { Lightbox } from '../components/Lightbox';

export function SermonsPage() {
  const { sermons, settings } = useChurchData();
  const [typeFilter, setTypeFilter] = useState<'All' | SermonMediaType>('All');
  const [dateFilter, setDateFilter] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [photoPreview, setPhotoPreview] = useState<{ url: string; title: string; dateLabel: string } | null>(null);

  const uniqueDates = useMemo(() => {
    const set = new Set<string>();
    sermons.forEach((s) => {
      if (s.dateLabel) set.add(s.dateLabel);
    });
    return ['All', ...Array.from(set)];
  }, [sermons]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sermons.filter((s) => {
      if (typeFilter !== 'All' && s.mediaType !== typeFilter) return false;
      if (dateFilter !== 'All' && s.dateLabel !== dateFilter) return false;
      if (q) {
        const hay = `${s.title} ${s.preacher} ${s.description} ${s.scriptureRef} ${s.dateLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sermons, typeFilter, dateFilter, query]);

  return (
    <div>
      <PageHeader
        kicker="Preaching Media"
        title="BE FED BY THE WORD."
        subtitle="Watch Sunday Worship Facebook Live recordings and revisit preaching moments shared from the pulpit of SBC CONVERGE."
      />

      <section className="py-12 lg:py-20 bg-[#F8F9FB] dark:bg-[#080F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-slate-200 dark:border-slate-800 mb-10">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 dark:bg-[#0F1B33] rounded-lg self-start">
              {(['All', 'Facebook Live Recording', 'Preaching Photograph'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTypeFilter(tab)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    typeFilter === tab
                      ? 'bg-white dark:bg-[#1A2F57] text-[#0F1F3D] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0F1F3D] dark:hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  aria-label="Filter by date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-full sm:w-auto pl-9 pr-8 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1B33] text-[#0F1F3D] dark:text-white"
                >
                  {uniqueDates.map((d) => (
                    <option key={d} value={d}>
                      {d === 'All' ? 'All Dates' : d}
                    </option>
                  ))}
                </select>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search preaching…"
                  aria-label="Search preaching"
                  className="w-full sm:w-60 pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1B33] text-[#0F1F3D] dark:text-white"
                />
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="p-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1B33] text-center">
              <p className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                No matching preaching entries found
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Try clearing your date or media type filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTypeFilter('All');
                  setDateFilter('All');
                  setQuery('');
                }}
                className="mt-5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {filtered.map((sermon) => {
                const isVideo = sermon.mediaType === 'Facebook Live Recording';
                return (
                  <article
                    key={sermon.id}
                    className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-7"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                      <div className="lg:col-span-7">
                        {isVideo ? (
                          <FacebookVideoFrame
                            url={sermon.facebookUrl}
                            title={sermon.title}
                            dateLabel={sermon.dateLabel}
                            thumbnailUrl={sermon.thumbnailUrl}
                            ctaLabel="WATCH PREACHING"
                            compact
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              isSafeImageSrc(sermon.thumbnailUrl) &&
                              setPhotoPreview({
                                url: sermon.thumbnailUrl,
                                title: sermon.title,
                                dateLabel: sermon.dateLabel,
                              })
                            }
                            disabled={!isSafeImageSrc(sermon.thumbnailUrl)}
                            className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 text-left disabled:cursor-default"
                          >
                            <SafeMediaImage
                              src={sermon.thumbnailUrl}
                              alt={sermon.title}
                              fallback={{
                                kicker: 'Preaching Photograph',
                                title: sermon.title,
                                subtitle: sermon.dateLabel,
                                scriptureRef: sermon.scriptureRef,
                                logoUrl: settings.logoUrl,
                                variant: 'gold',
                              }}
                            />
                          </button>
                        )}
                      </div>

                      <div className="lg:col-span-5 flex flex-col justify-between h-full">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                            <span className="inline-flex items-center gap-1 font-medium text-[#8A6408] dark:text-[#E7C25A]">
                              {isVideo ? <Video className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
                              {sermon.mediaType}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{sermon.dateLabel}</span>
                          </div>

                          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D] dark:text-white leading-snug">
                            {sermon.title}
                          </h2>

                          {sermon.preacher && (
                            <p className="mt-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                              {sermon.preacher}
                              {sermon.scriptureRef ? ` · ${sermon.scriptureRef}` : ''}
                            </p>
                          )}

                          {sermon.description && (
                            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              {sermon.description}
                            </p>
                          )}
                        </div>

                        {isSafeHref(sermon.facebookUrl) && (
                          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-3">
                            <a
                              href={sermon.facebookUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
                            >
                              <span>{isVideo ? 'WATCH PREACHING' : 'VIEW POST'}</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {photoPreview && (
        <Lightbox
          items={[photoPreview]}
          index={0}
          onClose={() => setPhotoPreview(null)}
          onChangeIndex={() => undefined}
        />
      )}
    </div>
  );
}
