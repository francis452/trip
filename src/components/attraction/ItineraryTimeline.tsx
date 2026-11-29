import type { Itinerary } from '@/types/attraction';
import { Clock, Route, UtensilsCrossed } from 'lucide-react';

export function ItineraryTimeline({ itineraries }: { itineraries: Itinerary[] }) {
  return (
    <div className="space-y-8">
      {itineraries.map((it) => (
        <article key={it.id}>
          <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="flex items-center gap-2 text-base font-semibold">
              <Route size={17} className="text-primary" aria-hidden />
              {it.name}
            </h3>
            <span className="tag bg-primary/10 text-primary">{it.days} 天</span>
            <span className="text-xs text-ink-faint">
              适合 {it.suitableFor} · 预计花费 {it.totalCost}
            </span>
          </header>

          <div className="mt-4 space-y-5">
            {it.dayPlans.map((day) => (
              <div key={day.day} className="card overflow-hidden">
                <div className="flex items-baseline gap-2 border-b border-line bg-canvas-subtle px-4 py-2.5">
                  <span className="font-num text-xs font-semibold text-primary">
                    DAY {day.day}
                  </span>
                  <span className="text-sm font-medium">{day.title}</span>
                </div>
                <p className="px-4 pt-3 text-sm text-ink-muted">{day.summary}</p>
                <ol className="relative px-4 pb-4 pt-2">
                  {day.stops.map((stop, i) => (
                    <li key={`${stop.time}-${i}`} className="relative flex gap-4 pb-5 last:pb-0">
                      {i < day.stops.length - 1 ? (
                        <span
                          className="absolute left-[3.4rem] top-8 h-[calc(100%-1.5rem)] w-px bg-line"
                          aria-hidden
                        />
                      ) : null}
                      <span className="w-[4.5rem] shrink-0 pt-0.5 text-right font-num text-sm font-medium text-primary">
                        {stop.time}
                      </span>
                      <span className="relative z-10 mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary ring-4 ring-white" aria-hidden />
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-2 font-medium">
                          {stop.name}
                          <span className="inline-flex items-center gap-1 text-xs font-normal text-ink-faint">
                            <Clock size={11} aria-hidden />
                            {stop.duration}
                          </span>
                          {stop.transport ? (
                            <span className="text-xs font-normal text-ink-faint">
                              {stop.transport}
                            </span>
                          ) : null}
                        </p>
                        {stop.highlight ? (
                          <p className="mt-1 text-sm leading-relaxed text-ink-muted">{stop.highlight}</p>
                        ) : null}
                        {stop.meal ? (
                          <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-accent/8 px-2 py-0.5 text-xs text-accent">
                            <UtensilsCrossed size={11} aria-hidden />
                            {stop.meal}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}