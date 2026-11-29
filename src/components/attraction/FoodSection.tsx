import { AlertTriangle, Clock, MapPin, UtensilsCrossed } from 'lucide-react';
import type { FoodRecommendation } from '@/types/attraction';

export function FoodSection({ food }: { food: FoodRecommendation[] }) {
  const byArea = food.reduce<Record<string, FoodRecommendation[]>>((acc, f) => {
    (acc[f.area] ??= []).push(f);
    return acc;
  }, {});

  return (
    <div className="space-y-7">
      {Object.entries(byArea).map(([area, items]) => (
        <div key={area}>
          <h3 className="flex items-center gap-2 text-base font-semibold">
            <MapPin size={15} className="text-primary" aria-hidden />
            {area}
          </h3>
          <ul className="mt-3 grid gap-3 md:grid-cols-2">
            {items.map((f, i) => (
              <li
                key={`${f.name}-${i}`}
                className={
                  f.isAvoid
                    ? 'card border-state-danger/30 bg-state-danger/5 p-4'
                    : 'card p-4'
                }
              >
                <div className="flex items-start gap-2">
                  {f.isAvoid ? (
                    <AlertTriangle size={16} className="mt-0.5 shrink-0 text-state-danger" aria-hidden />
                  ) : (
                    <UtensilsCrossed size={15} className="mt-0.5 shrink-0 text-primary" aria-hidden />
                  )}
                  <div className="min-w-0">
                    <p className="font-medium">
                      {f.name}
                      {f.isAvoid ? (
                        <span className="ml-2 tag bg-state-danger/10 text-state-danger">避坑</span>
                      ) : null}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-faint">
                      {f.cuisine}
                      {f.openingHours ? (
                        <span className="ml-2 inline-flex items-center gap-1">
                          <Clock size={10} aria-hidden />
                          {f.openingHours}
                        </span>
                      ) : null}
                    </p>
                  </div>
                </div>

                {!f.isAvoid ? (
                  <>
                    <p className="mt-2.5 text-sm text-ink-muted">
                      推荐：{f.recommendedDishes.join('、')}
                    </p>
                    <p className="mt-1.5 font-num text-sm font-medium text-accent">
                      人均 {f.pricePerPerson}
                    </p>
                  </>
                ) : (
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{f.reason}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}