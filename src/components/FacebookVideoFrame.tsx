import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useMediaAudio } from '../context/AudioContext';
import { CHURCH_HERO_PATH, CHURCH_LOGO_PATH } from '../data/seedData';
import { getFacebookEmbedUrl, isSafeHref, isSafeImageSrc } from '../utils/helpers';

interface FacebookVideoFrameProps {
  url: string;
  title: string;
  dateLabel?: string;
  thumbnailUrl?: string;
  ctaLabel?: string;
  compact?: boolean;
}

export function FacebookVideoFrame({
  url,
  title,
  dateLabel,
  thumbnailUrl,
  ctaLabel = 'Watch on Facebook',
  compact = false,
}: FacebookVideoFrameProps) {
  const { pauseForVideo } = useMediaAudio();
  const [loaded, setLoaded] = useState(false);

  const safeUrl = isSafeHref(url) ? url : '';
  const poster = isSafeImageSrc(thumbnailUrl) ? thumbnailUrl! : CHURCH_HERO_PATH;

  const handleLoadEmbed = () => {
    pauseForVideo();
    setLoaded(true);
  };

  return (
    <div className="space-y-3">
      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#081225] border border-slate-200 dark:border-slate-800">
        {loaded && safeUrl ? (
          <iframe
            src={getFacebookEmbedUrl(safeUrl)}
            title={title}
            className="w-full h-full border-0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <div className="relative w-full h-full">
            <img
              src={poster}
              alt={title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080F1E]/90 via-[#080F1E]/45 to-[#080F1E]/25" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <button
                type="button"
                onClick={handleLoadEmbed}
                disabled={!safeUrl}
                aria-label={`Load Facebook video preview for ${title}`}
                className={`group inline-flex items-center justify-center rounded-full bg-[#D4A42B] text-[#080F1E] hover:bg-[#E7C25A] transition-transform duration-200 hover:scale-105 shadow-xl disabled:opacity-50 ${
                  compact ? 'w-14 h-14' : 'w-16 h-16 sm:w-20 sm:h-20'
                }`}
              >
                <Play className={`${compact ? 'w-6 h-6' : 'w-7 h-7 sm:w-8 sm:h-8'} ml-1 fill-current`} />
              </button>
              <p className={`mt-4 font-serif font-semibold text-white max-w-lg ${compact ? 'text-xl' : 'text-2xl sm:text-3xl'}`}>
                {title}
              </p>
              {dateLabel && (
                <p className="mt-1 text-xs sm:text-sm text-slate-200">{dateLabel} · Facebook Live</p>
              )}
              <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#E7C25A] font-medium">
                <img
                  src={CHURCH_LOGO_PATH}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="w-5 h-5 rounded-full object-cover ring-1 ring-[#D4A42B]/70"
                />
                <span>Click to load embedded preview</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          If Facebook restricts the embedded player on this recording, open it directly below.
        </p>
        {safeUrl && (
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={pauseForVideo}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{ctaLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
