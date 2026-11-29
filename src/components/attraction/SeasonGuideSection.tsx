import type { SeasonGuide } from '@/types/attraction';
import { CROWD_LABEL, SEASON_LABEL } from '@/lib/constants';

const CROWD_STYLE: Record<string, string> = {
  low: 'bg-primary/10 text-primary',
  medium: 'bg-state-warn/10 text-state-warn',
  high: 'bg-state-danger/10 text-state-danger',
};

export function SeasonGuideSection({ seasons }: { seasons: SeasonGuide[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {seasons.map((s) => (
        <article key={s.season} className="card p-5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold">{SEASON_LABEL[s.season]}</h3>
            <span className="font-num text-sm text-ink-muted">{s.temperature}</span>
            <span className={`tag ${CROWD_STYLE[s.crowd]}`}>{CROWD_LABEL[s.crowd]}</span>
          </div>
          <p className="mt-2 text-xs text-ink-faint">{s.weather}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{s.description}</p>
          <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
            {s.tips.map((t) => (
              <li key={t} className="flex gap-2">
                <span className="text-accent" aria-hidden>
                  ·
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}