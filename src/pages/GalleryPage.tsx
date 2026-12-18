import { useMemo, useState } from 'react';
import { Image as ImageIcon, Maximize2 } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { isSafeImageSrc } from '../utils/helpers';
import { PageHeader } from '../components/PageHeader';
import { Lightbox } from '../components/Lightbox';

export function GalleryPage() {
  const { gallery, galleryCategories } = useChurchData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const validPhotos = useMemo(
    () => gallery.filter((photo) => isSafeImageSrc(photo.imageUrl)),
    [gallery]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: validPhotos.length };
    for (const cat of galleryCategories) {
      counts[cat.name] = 0;
    }
    for (const photo of validPhotos) {
      counts[photo.category] = (counts[photo.category] || 0) + 1;
    }
    return counts;
  }, [galleryCategories, validPhotos]);

  const categoryNames = useMemo(() => {
    const ordered = galleryCategories.map((c) => c.name);
    for (const photo of validPhotos) {
      if (photo.category && !ordered.includes(photo.category)) {
        ordered.push(photo.category);
      }
    }
    return ['All', ...ordered];
  }, [galleryCategories, validPhotos]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return validPhotos;
    return validPhotos.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory, validPhotos]);

  const lightboxItems = useMemo(
    () =>
      filtered.map((p) => ({
        url: p.imageUrl,
        title: p.title,
        caption: p.caption,
        dateLabel: [p.category, p.dateLabel].filter(Boolean).join(' · '),
      })),
    [filtered]
  );

  return (
    <div>
      <PageHeader
        kicker="Church Photo Gallery"
        title="CAPTURING MOMENTS. CELEBRATING GOD'S GOODNESS."
        subtitle="Worship gatherings, fellowship milestones, outreach, and everyday joy shared across SBC CONVERGE."
      />

      <section className="py-12 lg:py-20 bg-[#F8F9FB] dark:bg-[#080F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category tabs */}
          <div className="pb-6 mb-10 border-b border-slate-200 dark:border-slate-800">
            <div
              role="tablist"
              aria-label="Gallery categories"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {categoryNames.map((name) => {
                const active = selectedCategory === name;
                const count = categoryCounts[name] ?? 0;
                return (
                  <button
                    key={name}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(name);
                      setLightboxIndex(null);
                    }}
                    className={`relative pb-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'text-[#0F1F3D] dark:text-[#E7C25A]'
                        : 'text-slate-500 dark:text-slate-400 hover:text-[#0F1F3D] dark:hover:text-white'
                    }`}
                  >
                    {name}
                    <span className="ml-1.5 text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                      ({count})
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                        active ? 'opacity-100 bg-[#B8860B] dark:bg-[#E7C25A]' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="max-w-xl mx-auto py-16 px-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1B33] text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                {selectedCategory === 'All'
                  ? 'No Photos Uploaded Yet'
                  : `No Photos in ${selectedCategory} Yet`}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedCategory === 'All'
                  ? 'Church administrators can upload authentic gathering and ministry photographs from the Admin Dashboard.'
                  : 'New photographs for this album will appear here as soon as our media team uploads them.'}
              </p>
              {selectedCategory !== 'All' && validPhotos.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="mt-5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] transition-colors"
                >
                  View All Photos
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((photo, idx) => (
                <figure
                  key={photo.id}
                  className="group flex flex-col bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors hover:border-slate-300 dark:hover:border-slate-700"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open ${photo.title} in photo viewer`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-[#0B1730] text-left"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#080F1E]/70 text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>
                  <figcaption className="p-5 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-[#8A6408] dark:text-[#E7C25A]">
                        {photo.category}
                      </span>
                      {photo.dateLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{photo.dateLabel}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white leading-snug">
                      {photo.title}
                    </h3>
                    {photo.caption && (
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                        {photo.caption}
                      </p>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {lightboxIndex !== null && lightboxItems.length > 0 && (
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
