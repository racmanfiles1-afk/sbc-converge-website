import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { ANNOUNCEMENT_CATEGORIES } from '../types';
import type { Announcement, AnnouncementCategory } from '../types';
import { PageHeader } from '../components/PageHeader';
import { AnnouncementCard } from '../components/AnnouncementCard';

export function AnnouncementsPage() {
  const { announcements, settings } = useChurchData();
  const [category, setCategory] = useState<'All' | AnnouncementCategory>('All');
  const [query, setQuery] = useState('');

  const published = useMemo(
    () =>
      announcements
        .filter((a) => a.published)
        .sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || '')),
    [announcements]
  );

  const normalizeGroup = (raw?: string) => {
    const trimmed = (raw || '').trim();
    if (!trimmed || trimmed.toUpperCase() === 'DECEMBER ANNOUNCEMENTS') {
      return 'OCTOBER - DECEMBER ANNOUNCEMENTS';
    }
    return trimmed;
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return published.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (q) {
        const hay = `${item.title} ${item.caption} ${item.category} ${item.scriptureRef} ${normalizeGroup(item.monthGroup)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [published, category, query]);

  const grouped = useMemo(() => {
    const order: string[] = [];
    const buckets: Record<string, Announcement[]> = {};
    for (const item of filtered) {
      const key = normalizeGroup(item.monthGroup);
      if (!buckets[key]) {
        buckets[key] = [];
        order.push(key);
      }
      buckets[key].push(item);
    }
    return order.map((group) => ({ group, items: buckets[group] }));
  }, [filtered]);

  return (
    <div>
      <PageHeader
        kicker="Church Updates & Celebrations"
        title="Announcements"
        subtitle="Rejoice with our church family in milestones, licensure achievements, birthdays, and gratitude for our pastors."
      />

      <section className="py-12 lg:py-20 bg-[#F8F9FB] dark:bg-[#080F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-slate-200 dark:border-slate-800 mb-10">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 dark:bg-[#0F1B33] rounded-lg">
              {(['All', ...ANNOUNCEMENT_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    category === cat
                      ? 'bg-white dark:bg-[#1A2F57] text-[#0F1F3D] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0F1F3D] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search announcements…"
                aria-label="Search announcements"
                className="w-full lg:w-64 pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1B33] text-[#0F1F3D] dark:text-white"
              />
            </div>
          </div>

          {grouped.length === 0 ? (
            <div className="p-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1B33] text-center">
              <p className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                No announcements match your filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E]"
              >
                Show All Announcements
              </button>
            </div>
          ) : (
            <div className="space-y-14">
              {grouped.map(({ group, items }) => (
                <div key={group}>
                  <div className="flex items-baseline justify-between gap-4 mb-6">
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1F3D] dark:text-white tracking-wide">
                      {group}
                    </h2>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                      {items.length} {items.length === 1 ? 'post' : 'posts'} · Newest first
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                      <AnnouncementCard
                        key={item.id}
                        announcement={item}
                        logoUrl={settings.logoUrl}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
