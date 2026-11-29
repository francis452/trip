import Link from 'next/link';
import { attractions } from '@/lib/attractions';
import { SEASON_LABEL, SEASON_ORDER } from '@/lib/constants';
import type { Season } from '@/types/attraction';
import { isGoodSeason } from '@/lib/filters';

const MONTHS: Record<Season, number[]> = {
  spring: [3, 4, 5],
  summer: [6, 7, 8],
  autumn: [9, 10, 11],
  winter: [12, 1, 2],
};

export function SeasonPicker() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {SEASON_ORDER.map((season: Season) => {
        const picks = attractions.filter((a) => isGoodSeason(a, season)).slice(0, 3);
        return (
          <div key={season} className="card p-5">
            <div className="flex items-baseline justify-between">
              <h3 className="font-semibold">{SEASON_LABEL[season]}</h3>
              <span className="font-num text-xs text-ink-faint">
                {MONTHS[season].join('/')} 月
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {picks.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/attractions/${a.slug}/`}
                    className="flex items-baseline justify-between gap-2 text-sm hover:text-primary"
                  >
                    <span className="truncate">{a.name}</span>
                    <span className="shrink-0 text-xs text-ink-faint">
                      {a.region.province}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}