import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2 } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { formatManilaDateTime, getCountdownParts } from '../utils/helpers';

function CountdownUnit({ value, label }: { value: number; label: string }) {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full min-w-[74px] sm:min-w-[108px] h-[78px] sm:h-[106px] rounded-xl bg-white/10 border border-[#D4A42B]/30 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-6xl font-semibold text-white tabular-nums leading-none"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#E7C25A]">
        {label}
      </span>
    </div>
  );
}

export function CountdownSection() {
  const { settings } = useChurchData();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!settings.countdownEnabled) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [settings.countdownEnabled]);

  if (!settings.countdownEnabled) return null;

  const parts = getCountdownParts(settings.countdownTargetIso, now);
  if (!parts.valid) return null;

  const manilaLabel = formatManilaDateTime(settings.countdownTargetIso);
  const manilaNowLabel = formatManilaDateTime(new Date(now).toISOString());

  return (
    <section
      aria-labelledby="countdown-heading"
      className="relative py-16 lg:py-20 bg-[#0B1730] text-white overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#E7C25A] mb-3">
          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          Countdown · Philippine Time
        </p>
        <h2 id="countdown-heading" className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
          {settings.countdownTitle || 'Upcoming Church Gathering'}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          {settings.countdownSubtitle || (manilaLabel ? `${manilaLabel} (Asia/Manila)` : '')}
        </p>

        {parts.completed ? (
          <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-3 px-6 py-4 rounded-xl bg-white/10 border border-[#D4A42B]/40 text-left max-w-xl">
            <CheckCircle2 className="w-6 h-6 text-[#E7C25A] shrink-0" />
            <p className="text-sm sm:text-base text-white leading-relaxed">
              {settings.countdownCompletedMessage ||
                'This event has arrived. Thank you for joining SBC CONVERGE!'}
            </p>
          </div>
        ) : (
          <>
            <div
              className="mt-10 grid grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto"
              role="timer"
              aria-live="off"
              aria-label={`${parts.days} days, ${parts.hours} hours, ${parts.minutes} minutes, ${parts.seconds} seconds remaining`}
            >
              <CountdownUnit value={parts.days} label="Days" />
              <CountdownUnit value={parts.hours} label="Hours" />
              <CountdownUnit value={parts.minutes} label="Minutes" />
              <CountdownUnit value={parts.seconds} label="Seconds" />
            </div>
            {manilaLabel && manilaNowLabel && (
              <p className="mt-6 text-xs text-slate-300/90 tabular-nums">
                Target: {manilaLabel} (GMT+8) · Philippine Time now: {manilaNowLabel}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
