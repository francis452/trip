import { CalendarDays, Clock, Ticket, Sun } from 'lucide-react';
import type { Attraction } from '@/types/attraction';
import { SEASON_LABEL } from '@/lib/constants';

export function InfoStatsBar({ a }: { a: Attraction }) {
  const items = [
    { icon: Clock, label: '建议游玩', value: `${a.stats.suggestedDays} 天` },
    { icon: Ticket, label: '门票', value: a.stats.ticketPriceRange },
    { icon: Sun, label: '最佳季节', value: SEASON_LABEL[a.stats.bestSeason] },
    { icon: CalendarDays, label: '开放时间', value: a.stats.openHours },
  ];

  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-4">
      {items.map(({ icon: Icon, label, value }) => (
        <div key={label} className="bg-white px-4 py-3.5">
          <dt className="flex items-center gap-1.5 text-xs text-ink-faint">
            <Icon size={13} aria-hidden />
            {label}
          </dt>
          <dd className="mt-1 truncate text-sm font-semibold text-ink" title={value}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}