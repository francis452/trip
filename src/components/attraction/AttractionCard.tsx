import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, Clock, Ticket } from 'lucide-react';
import clsx from 'clsx';
import type { Attraction } from '@/types/attraction';
import { SEASON_LABEL, TYPE_LABEL } from '@/lib/constants';

export function AttractionCard({
  a,
  rank,
  className,
  compact = false,
}: {
  a: Pick<Attraction, 'slug' | 'name' | 'tagline' | 'type' | 'region' | 'cover' | 'stats'>;
  rank?: number;
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={`/attractions/${a.slug}/`}
      className={clsx(
        'card card-hover group flex flex-col overflow-hidden',
        compact ? 'sm:flex-row' : '',
        className,
      )}
    >
      <div
        className={clsx(
          'relative overflow-hidden bg-canvas-deep',
          compact ? 'aspect-[16/10] sm:aspect-auto sm:w-56 sm:shrink-0' : 'aspect-[16/9]',
        )}
      >
        <Image
          src={a.cover.src}
          alt={a.cover.alt}
          width={a.cover.width}
          height={a.cover.height}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {typeof rank === 'number' ? (
          <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-num text-sm font-bold text-white shadow-card">
            {rank}
          </span>
        ) : null}
        <span className="absolute right-3 top-3 tag bg-white/90 text-ink backdrop-blur">
          {TYPE_LABEL[a.type]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-baseline gap-2">
          <h3 className="text-base font-semibold tracking-tight group-hover:text-primary">
            {a.name}
          </h3>
          <span className="text-xs text-ink-faint">{a.region.province}</span>
        </div>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">{a.tagline}</p>

        {!compact ? (
          <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 text-xs">
            <div>
              <dt className="flex items-center gap-1 text-ink-faint">
                <Clock size={12} /> 建议
              </dt>
              <dd className="mt-0.5 font-num font-medium text-ink">
                {a.stats.suggestedDays} 天
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1 text-ink-faint">
                <Ticket size={12} /> 门票
              </dt>
              <dd className="mt-0.5 font-num font-medium text-ink">{a.stats.ticketPriceRange}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1 text-ink-faint">
                <CalendarDays size={12} /> 最佳
              </dt>
              <dd className="mt-0.5 font-medium text-ink">{SEASON_LABEL[a.stats.bestSeason]}</dd>
            </div>
          </dl>
        ) : null}
      </div>
    </Link>
  );
}
