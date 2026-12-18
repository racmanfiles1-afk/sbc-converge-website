import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import type { Announcement } from '../types';
import { isSafeHref } from '../utils/helpers';
import { getPlateVariantForCategory, SafeMediaImage } from './EditorialPlate';

interface AnnouncementCardProps {
  announcement: Announcement;
  logoUrl?: string;
  expandable?: boolean;
}

export function AnnouncementCard({
  announcement,
  logoUrl,
  expandable = true,
}: AnnouncementCardProps) {
  const [expanded, setExpanded] = useState(false);
  const isLong = announcement.caption.length > 260;
  const previewText =
    expandable && isLong && !expanded
      ? `${announcement.caption.slice(0, 260).trimEnd()}…`
      : announcement.caption;

  return (
    <article className="flex flex-col bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors hover:border-slate-300 dark:hover:border-slate-700">
      <Link
        to={`/announcements/${announcement.id}`}
        className="block aspect-[16/10] w-full overflow-hidden bg-[#0B1730]"
      >
        <SafeMediaImage
          src={announcement.imageUrl}
          alt={announcement.title}
          className="w-full h-full object-contain transition-transform duration-300 hover:scale-[1.015]"
          fallback={{
            kicker: announcement.category,
            title: announcement.title,
            scriptureRef: announcement.scriptureRef,
            logoUrl,
            variant: getPlateVariantForCategory(announcement.category),
            compact: true,
          }}
        />
      </Link>

      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium text-[#8A6408] dark:text-[#E7C25A]">
            {announcement.category}
          </span>
          <span aria-hidden="true">·</span>
          <span>{announcement.dateLabel}</span>
          {announcement.scriptureRef && (
            <>
              <span aria-hidden="true">·</span>
              <span className="italic font-serif text-[13px]">{announcement.scriptureRef}</span>
            </>
          )}
        </div>

        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white leading-snug">
          <Link
            to={`/announcements/${announcement.id}`}
            className="hover:text-[#8A6408] dark:hover:text-[#E7C25A] transition-colors"
          >
            {announcement.title}
          </Link>
        </h3>

        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line flex-1">
          {previewText}
        </p>

        {expandable && isLong && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-2 self-start inline-flex items-center gap-1 text-xs font-medium text-[#8A6408] dark:text-[#E7C25A] hover:underline"
          >
            {expanded ? (
              <>
                Show less <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                Expand caption <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        )}

        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/announcements/${announcement.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1F3D] dark:text-white hover:text-[#8A6408] dark:hover:text-[#E7C25A] transition-colors"
          >
            Read More
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {isSafeHref(announcement.facebookUrl) && (
            <a
              href={announcement.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F1F3D] dark:hover:text-white transition-colors"
            >
              View Original Facebook Post
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
