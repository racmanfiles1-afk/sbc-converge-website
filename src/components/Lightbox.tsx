import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { isSafeImageSrc } from '../utils/helpers';

export interface LightboxItem {
  url: string;
  title?: string;
  caption?: string;
  dateLabel?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

export function Lightbox({ items, index, onClose, onChangeIndex }: LightboxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const current = items[index];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((index + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((index - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [index, items.length, onChangeIndex, onClose]);

  if (!current || !isSafeImageSrc(current.url)) return null;

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // fullscreen unsupported
    }
  };

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={current.title || 'Photo viewer'}
      className="fixed inset-0 z-50 bg-[#050A14]/95 backdrop-blur-sm flex flex-col"
    >
      <div className="flex items-center justify-between px-4 sm:px-6 h-16 border-b border-white/10 text-white shrink-0">
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">{current.title || 'Photograph'}</p>
          {items.length > 1 && (
            <p className="text-xs text-slate-400 tabular-nums">
              {index + 1} of {items.length}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label="Toggle full screen"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:bg-white/10 transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-10 min-h-0">
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((index - 1 + items.length) % items.length)}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/50 text-white hover:bg-black/80 border border-white/15 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <img
          src={current.url}
          alt={current.title || current.caption || 'Church photograph'}
          referrerPolicy="no-referrer"
          className="max-w-full max-h-full object-contain rounded-md shadow-2xl"
        />

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((index + 1) % items.length)}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/50 text-white hover:bg-black/80 border border-white/15 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {(current.caption || current.dateLabel) && (
        <div className="px-4 sm:px-6 py-4 border-t border-white/10 text-center text-slate-200 shrink-0">
          {current.caption && <p className="text-sm max-w-2xl mx-auto">{current.caption}</p>}
          {current.dateLabel && <p className="text-xs text-slate-400 mt-1">{current.dateLabel}</p>}
        </div>
      )}
    </div>
  );
}
