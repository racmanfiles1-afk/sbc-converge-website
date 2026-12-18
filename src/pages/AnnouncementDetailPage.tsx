import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ExternalLink, Maximize2, Share2 } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { isSafeHref, isSafeImageSrc } from '../utils/helpers';
import { getPlateVariantForCategory, SafeMediaImage } from '../components/EditorialPlate';
import { AnnouncementCard } from '../components/AnnouncementCard';
import { Lightbox } from '../components/Lightbox';

export function AnnouncementDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { announcements, settings, isAdmin, showToast } = useChurchData();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const announcement = useMemo(() => {
    if (!id) return null;
    const match = announcements.find((a) => a.id === id);
    if (!match) return null;
    if (!match.published && !isAdmin) return null;
    return match;
  }, [announcements, id, isAdmin]);

  const related = useMemo(() => {
    if (!announcement) return [];
    const others = announcements.filter((a) => a.published && a.id !== announcement.id);
    const sameMonth = others.filter((a) => a.monthGroup === announcement.monthGroup);
    const differentMonth = others.filter((a) => a.monthGroup !== announcement.monthGroup);
    return [...sameMonth, ...differentMonth].slice(0, 3);
  }, [announcement, announcements]);

  const handleShare = async () => {
    if (!announcement) return;
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: announcement.title,
          text: `${announcement.title} — ${settings.churchName}`,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      showToast('Announcement link copied to clipboard.', 'success');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        showToast('Announcement link copied to clipboard.', 'success');
        window.setTimeout(() => setCopied(false), 2500);
      } catch {
        showToast('Unable to copy link on this browser.', 'info');
      }
    }
  };

  if (!announcement) {
    return (
      <section className="py-20 bg-[#F8F9FB] dark:bg-[#080F1E]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
            Announcements
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#0F1F3D] dark:text-white">
            Announcement Not Found
          </h1>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            This announcement may have been moved or is no longer published.
          </p>
          <Link
            to="/announcements"
            className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Announcements
          </Link>
        </div>
      </section>
    );
  }

  const hasRealImage = isSafeImageSrc(announcement.imageUrl);

  return (
    <div className="bg-[#F8F9FB] dark:bg-[#080F1E]">
      {/* Compact navy top band */}
      <section className="bg-[#0B1730] text-white border-b border-slate-800/80 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/announcements"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-[#E7C25A] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Announcements
          </Link>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-300">
            <span className="font-medium tracking-[0.14em] uppercase text-[#E7C25A]">
              {announcement.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{announcement.dateLabel}</span>
            {announcement.monthGroup && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {announcement.monthGroup.trim().toUpperCase() === 'DECEMBER ANNOUNCEMENTS'
                    ? 'OCTOBER - DECEMBER ANNOUNCEMENTS'
                    : announcement.monthGroup}
                </span>
              </>
            )}
            {!announcement.published && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-amber-300 font-medium">Unpublished Draft</span>
              </>
            )}
          </div>

          <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold leading-[1.12] text-white">
            {announcement.title}
          </h1>
        </div>
      </section>

      {/* Main article body */}
      <article className="py-10 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            {/* Hero media or editorial plate */}
            <div
              className={`relative w-full bg-[#0B1730] overflow-hidden ${
                hasRealImage ? 'flex items-center justify-center' : 'aspect-[16/10]'
              }`}
            >
              {hasRealImage ? (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="View full-size announcement image"
                  className="group relative flex items-center justify-center w-full text-left"
                >
                  <SafeMediaImage
                    src={announcement.imageUrl}
                    alt={announcement.title}
                    loading="eager"
                    className="w-full max-h-[640px] object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                    fallback={{
                      kicker: announcement.category,
                      title: announcement.title,
                      subtitle: announcement.dateLabel,
                      scriptureRef: announcement.scriptureRef,
                      logoUrl: settings.logoUrl,
                      variant: getPlateVariantForCategory(announcement.category),
                    }}
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080F1E]/80 text-white text-xs font-medium opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Expand Photo
                  </span>
                </button>
              ) : (
                <SafeMediaImage
                  src=""
                  alt={announcement.title}
                  fallback={{
                    kicker: announcement.category,
                    title: announcement.title,
                    subtitle: announcement.dateLabel,
                    scriptureRef: announcement.scriptureRef,
                    logoUrl: settings.logoUrl,
                    variant: getPlateVariantForCategory(announcement.category),
                  }}
                />
              )}
            </div>

            <div className="p-6 sm:p-10 lg:p-12">
              <div className="text-[15px] sm:text-base text-slate-700 dark:text-slate-200 leading-[1.85] whitespace-pre-line">
                {announcement.caption}
              </div>

              {(announcement.scriptureText || announcement.scriptureRef) && (
                <figure className="mt-10 py-6 px-6 sm:px-8 border-y border-slate-200 dark:border-slate-700/80 text-center bg-[#F8F9FB] dark:bg-[#0B1529]/70 rounded-lg">
                  {announcement.scriptureText && (
                    <blockquote className="font-serif italic text-xl sm:text-2xl text-[#0F1F3D] dark:text-white leading-relaxed">
                      “{announcement.scriptureText}”
                    </blockquote>
                  )}
                  {announcement.scriptureRef && (
                    <figcaption className="mt-2.5 text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                      {announcement.scriptureRef}
                    </figcaption>
                  )}
                </figure>
              )}

              <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {isSafeHref(announcement.facebookUrl) && (
                    <a
                      href={announcement.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
                    >
                      View Original Facebook Post
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleShare()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                    {copied ? 'Link Copied' : 'Share'}
                  </button>
                </div>

                <Link
                  to="/announcements"
                  className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-[#0F1F3D] dark:hover:text-white transition-colors"
                >
                  All Announcements
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related announcements */}
      {related.length > 0 && (
        <section className="pb-16 lg:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-baseline justify-between gap-4 mb-7">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1F3D] dark:text-white">
                More from Our Church Family
              </h2>
              <Link
                to="/announcements"
                className="text-xs font-semibold text-[#8A6408] dark:text-[#E7C25A] hover:underline whitespace-nowrap"
              >
                View all
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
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
      )}

      {lightboxOpen && hasRealImage && (
        <Lightbox
          items={[
            {
              url: announcement.imageUrl,
              title: announcement.title,
              caption: announcement.dateLabel,
            },
          ]}
          index={0}
          onClose={() => setLightboxOpen(false)}
          onChangeIndex={() => undefined}
        />
      )}
    </div>
  );
}
