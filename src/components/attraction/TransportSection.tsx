import {
  Bus,
  Car,
  Plane,
  Route,
  Train,
  TramFront,
  CableCar,
  ArrowRight,
} from 'lucide-react';
import type { TransportMode, TransportOption } from '@/types/attraction';

const ICONS: Record<TransportMode, typeof Train> = {
  train: Train,
  flight: Plane,
  car: Car,
  bus: Bus,
  metro: TramFront,
  shuttle: Route,
  ropeway: CableCar,
};

export function TransportOptionList({
  options,
  title,
  desc,
}: {
  options: TransportOption[];
  title: string;
  desc?: string;
}) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      {desc ? <p className="mt-1 text-sm text-ink-muted">{desc}</p> : null}

      <ul className="mt-4 space-y-3">
        {options.map((o, i) => {
          const Icon = ICONS[o.mode];
          return (
            <li key={`${o.mode}-${i}`} className="card p-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon size={16} aria-hidden />
                </span>
                <span className="font-medium">{o.from ?? o.mode}</span>
                <span className="font-num text-sm text-ink-muted">{o.duration}</span>
                <span className="font-num text-sm text-accent">{o.cost}</span>
                {o.frequency ? (
                  <span className="text-xs text-ink-faint">班次：{o.frequency}</span>
                ) : null}
              </div>

              <ol className="mt-3 space-y-1.5">
                {o.steps.map((s, si) => (
                  <li key={si} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                    <ArrowRight size={13} className="mt-1 shrink-0 text-ink-faint" aria-hidden />
                    <span>{s}</span>
                  </li>
                ))}
              </ol>

              {o.notes ? (
                <p className="mt-2.5 rounded-md bg-accent/8 px-3 py-2 text-xs leading-relaxed text-accent">
                  {o.notes}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}