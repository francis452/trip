import clsx from 'clsx';
import type { ReactNode } from 'react';

type Tone = 'primary' | 'accent' | 'neutral' | 'outline';

const TONES: Record<Tone, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/10 text-accent',
  neutral: 'bg-canvas-deep text-ink-muted',
  outline: 'border border-line text-ink-muted',
};

export function Tag({
  tone = 'neutral',
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return <span className={clsx('tag', TONES[tone], className)}>{children}</span>;
}