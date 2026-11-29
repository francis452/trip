'use client';

import { useState } from 'react';
import clsx from 'clsx';
import type { MonthlyRating } from '@/types/attraction';
import { SUITABILITY_LABEL } from '@/lib/constants';

const LEVEL_CLASS: Record<number, string> = {
  5: 'bg-suit-5',
  4: 'bg-suit-4',
  3: 'bg-suit-3',
  2: 'bg-suit-2',
  1: 'bg-suit-1',
};

export function MonthlySuitability({ monthly }: { monthly: MonthlyRating[] }) {
  const [selected, setSelected] = useState<number>(0);
  const current = monthly[selected];

  return (
    <div>
      <div className="flex items-end gap-1 sm:gap-1.5" role="group" aria-label="逐月游览适宜度">
        {monthly.map((m, i) => (
          <button
            key={m.month}
            onClick={() => setSelected(i)}
            aria-pressed={selected === i}
            title={`${m.month} 月：${SUITABILITY_LABEL[m.level]} —— ${m.note}`}
            className={clsx(
              'group flex flex-1 flex-col items-center gap-1.5 rounded-t-md px-0.5 pt-1 pb-1 transition',
              selected === i ? 'bg-canvas-subtle' : 'hover:bg-canvas-subtle/60',
            )}
          >
            <span className="font-num text-[10px] text-ink-faint sm:text-xs">{m.month}</span>
            <span
              className={clsx(
                'w-full rounded-t-sm transition-all',
                LEVEL_CLASS[m.level],
                selected === i ? 'h-14 sm:h-16' : 'h-10 sm:h-12',
              )}
              aria-hidden
            />
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-faint">
        {([5, 4, 3, 2, 1] as const).map((lv) => (
          <span key={lv} className="inline-flex items-center gap-1.5">
            <span className={clsx('h-2.5 w-4 rounded-sm', LEVEL_CLASS[lv])} aria-hidden />
            {SUITABILITY_LABEL[lv]}
          </span>
        ))}
      </div>

      <p className="mt-4 rounded-lg bg-canvas-subtle p-4 text-sm leading-relaxed text-ink">
        <span className="font-num font-semibold text-primary">{current.month} 月</span>
        <span className="mx-2 text-ink-faint">·</span>
        <span className="font-medium">{SUITABILITY_LABEL[current.level]}</span>
        <span className="mx-2 text-ink-faint">·</span>
        {current.note}
      </p>
    </div>
  );
}