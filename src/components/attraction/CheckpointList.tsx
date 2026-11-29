import { Camera, Clock, MapPin, Users } from 'lucide-react';
import type { Checkpoint } from '@/types/attraction';

export function CheckpointList({ checkpoints }: { checkpoints: Checkpoint[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {checkpoints.map((c, i) => (
        <li key={c.name} className="card p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-num text-sm font-semibold text-primary">
              {i + 1}
            </span>
            <div className="min-w-0">
              <h3 className="font-semibold">{c.name}</h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-ink-faint">
                <MapPin size={11} aria-hidden />
                {c.location}
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{c.description}</p>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-faint">
            <span className="inline-flex items-center gap-1">
              <Clock size={11} aria-hidden />
              建议停留 {c.stayDuration}
            </span>
          </div>

          {c.photoTip ? (
            <p className="mt-3 flex gap-2 rounded-lg bg-canvas-subtle p-3 text-xs leading-relaxed text-ink-muted">
              <Camera size={13} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              <span>
                <span className="font-medium text-ink">拍照建议：</span>
                {c.photoTip}
              </span>
            </p>
          ) : null}

          {c.crowdTip ? (
            <p className="mt-2 flex gap-2 text-xs leading-relaxed text-ink-faint">
              <Users size={13} className="mt-0.5 shrink-0" aria-hidden />
              <span>{c.crowdTip}</span>
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}