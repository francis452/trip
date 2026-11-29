import { BadgeCheck, Building2, MapPin } from 'lucide-react';
import type { HotelSuggestion } from '@/types/attraction';

const TIER_LABEL: Record<string, string> = {
  budget: '经济型',
  comfort: '舒适型',
  premium: '高端',
};

export function HotelSection({ hotels }: { hotels: HotelSuggestion[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {hotels.map((h) => (
        <article key={h.area} className="card p-5">
          <h3 className="flex items-center gap-2 font-semibold">
            <MapPin size={15} className="text-primary" aria-hidden />
            {h.area}
          </h3>

          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex gap-2">
              <dt className="shrink-0 text-ink-faint">优势</dt>
              <dd className="text-ink-muted">{h.pros}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="shrink-0 text-ink-faint">不足</dt>
              <dd className="text-ink-muted">{h.cons}</dd>
            </div>
          </dl>

          <ul className="mt-4 space-y-2 border-t border-line pt-3">
            {h.tiers.map((t) => (
              <li key={t.tier} className="flex items-baseline justify-between gap-3 text-sm">
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <Building2 size={13} className="text-ink-faint" aria-hidden />
                  {TIER_LABEL[t.tier]}
                </span>
                <span className="font-num font-medium text-ink">{t.priceRange}</span>
              </li>
            ))}
          </ul>

          {h.tiers.some((t) => t.note) ? (
            <ul className="mt-2 space-y-1 text-xs text-ink-faint">
              {h.tiers
                .filter((t) => t.note)
                .map((t) => (
                  <li key={t.tier} className="flex gap-1.5">
                    <BadgeCheck size={11} className="mt-0.5 shrink-0 text-primary" aria-hidden />
                    {t.note}
                  </li>
                ))}
            </ul>
          ) : null}

          {h.bookingTip ? (
            <p className="mt-3 rounded-md bg-accent/8 px-3 py-2 text-xs leading-relaxed text-accent">
              {h.bookingTip}
            </p>
          ) : null}
        </article>
      ))}
    </div>
  );
}