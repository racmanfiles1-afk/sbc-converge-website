import { useState } from 'react';
import { CHURCH_LOGO_PATH } from '../data/seedData';
import { isSafeImageSrc } from '../utils/helpers';

export type PlateVariant = 'navy' | 'ivory' | 'gold' | 'slate' | 'midnight';

interface EditorialPlateProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  scriptureRef?: string;
  logoUrl?: string;
  variant?: PlateVariant;
  compact?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<PlateVariant, { bg: string; border: string; kicker: string; title: string; sub: string; line: string }> = {
  navy: {
    bg: 'bg-gradient-to-br from-[#0B1730] via-[#102247] to-[#081225]',
    border: 'border-[#D4A42B]/30',
    kicker: 'text-[#E7C25A]',
    title: 'text-white',
    sub: 'text-slate-300',
    line: 'bg-[#D4A42B]/40',
  },
  midnight: {
    bg: 'bg-gradient-to-br from-[#091224] via-[#15294F] to-[#0C1A36]',
    border: 'border-[#D4A42B]/35',
    kicker: 'text-[#E7C25A]',
    title: 'text-white',
    sub: 'text-slate-300',
    line: 'bg-[#D4A42B]/45',
  },
  ivory: {
    bg: 'bg-gradient-to-br from-[#F4F6FA] via-[#FFFFFF] to-[#E9EEF6] dark:from-[#101E3A] dark:via-[#142649] dark:to-[#0C172E]',
    border: 'border-[#0F1F3D]/15 dark:border-[#D4A42B]/30',
    kicker: 'text-[#8A6408] dark:text-[#E7C25A]',
    title: 'text-[#0F1F3D] dark:text-white',
    sub: 'text-slate-600 dark:text-slate-300',
    line: 'bg-[#B8860B]/40 dark:bg-[#D4A42B]/40',
  },
  gold: {
    bg: 'bg-gradient-to-br from-[#122446] via-[#1A315C] to-[#0D1A35]',
    border: 'border-[#E7C25A]/45',
    kicker: 'text-[#F1D57E]',
    title: 'text-white',
    sub: 'text-slate-200',
    line: 'bg-[#E7C25A]/55',
  },
  slate: {
    bg: 'bg-gradient-to-br from-[#18263F] via-[#1E3152] to-[#111D33]',
    border: 'border-slate-500/35',
    kicker: 'text-[#E7C25A]',
    title: 'text-white',
    sub: 'text-slate-300',
    line: 'bg-[#D4A42B]/40',
  },
};

export function getPlateVariantForCategory(category: string): PlateVariant {
  switch (category) {
    case 'Celebration':
      return 'gold';
    case 'Licensure & Exams':
      return 'navy';
    case 'Birthday':
      return 'midnight';
    case 'Appreciation':
      return 'gold';
    default:
      return 'slate';
  }
}

export function EditorialPlate({
  kicker,
  title,
  subtitle,
  scriptureRef,
  logoUrl = CHURCH_LOGO_PATH,
  variant = 'navy',
  compact = false,
  className = '',
}: EditorialPlateProps) {
  const styles = VARIANT_CLASSES[variant];
  const safeLogo = isSafeImageSrc(logoUrl) ? logoUrl : CHURCH_LOGO_PATH;

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex flex-col items-center justify-center text-center select-none ${styles.bg} ${compact ? 'p-5' : 'p-7 sm:p-9'} ${className}`}
    >
      {/* Subtle architectural hairline frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-3 sm:inset-4 border ${styles.border} rounded-sm`}
      />
      {/* Delicate corner crosshairs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 opacity-[0.06] text-[#D4A42B]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <line x1="60" y1="8" x2="60" y2="112" />
        <line x1="20" y1="42" x2="100" y2="42" />
        <circle cx="60" cy="60" r="50" />
      </svg>

      <div className="relative z-10 flex flex-col items-center max-w-[90%]">
        <img
          src={safeLogo}
          alt="SBC CONVERGE seal"
          referrerPolicy="no-referrer"
          className={`${compact ? 'w-10 h-10 mb-3' : 'w-12 h-12 mb-4'} rounded-full object-cover ring-2 ring-[#D4A42B]/60 shadow-sm`}
        />
        {kicker && (
          <p className={`text-[11px] font-medium tracking-[0.18em] uppercase mb-2 ${styles.kicker}`}>
            {kicker}
          </p>
        )}
        <div className={`w-10 h-px mb-3 ${styles.line}`} aria-hidden="true" />
        <p
          className={`font-serif font-semibold leading-tight text-balance ${
            compact ? 'text-xl sm:text-2xl line-clamp-2' : 'text-2xl sm:text-3xl line-clamp-3'
          } ${styles.title}`}
        >
          {title}
        </p>
        {subtitle && (
          <p className={`mt-2 text-xs sm:text-sm leading-relaxed line-clamp-2 ${styles.sub}`}>
            {subtitle}
          </p>
        )}
        {scriptureRef && (
          <p className={`mt-3 font-serif italic text-xs sm:text-sm ${styles.kicker}`}>
            {scriptureRef}
          </p>
        )}
      </div>
    </div>
  );
}

interface SafeMediaImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallback: Omit<EditorialPlateProps, 'className'>;
  loading?: 'lazy' | 'eager';
}

export function SafeMediaImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallback,
  loading = 'lazy',
}: SafeMediaImageProps) {
  const [failed, setFailed] = useState(false);
  const validSrc = !failed && isSafeImageSrc(src) ? src!.trim() : '';

  if (!validSrc) {
    return <EditorialPlate {...fallback} />;
  }

  return (
    <img
      src={validSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
