interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
}

export function PageHeader({ kicker, title, subtitle }: PageHeaderProps) {
  return (
    <section className="bg-[#0B1730] text-white border-b border-slate-800/80 py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#E7C25A] mb-3">
          {kicker}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.1] text-white max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
