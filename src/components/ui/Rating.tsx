import { Star } from 'lucide-react';

export function Rating({ value, size = 14 }: { value: number; size?: number }) {
  const full = Math.floor(value);
  const hasHalf = value - full >= 0.4;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`评分 ${value.toFixed(1)} / 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={
            i < full ? 'fill-accent text-accent' : hasHalf && i === full ? 'fill-accent/50 text-accent' : 'fill-line text-line'
          }
        />
      ))}
      <span className="ml-1 font-num text-sm font-medium text-ink">{value.toFixed(1)}</span>
    </span>
  );
}