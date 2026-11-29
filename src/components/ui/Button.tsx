import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import clsx from 'clsx';

type Variant = 'primary' | 'outline' | 'ghost' | 'accent';
type Size = 'sm' | 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-dark border border-transparent',
  accent: 'bg-accent text-white hover:bg-accent/90 border border-transparent',
  outline: 'border border-line bg-white text-ink hover:border-primary hover:text-primary',
  ghost: 'border border-transparent text-ink hover:bg-canvas-subtle',
};

const SIZES: Record<Size, string> = {
  sm: 'h-9 px-3 text-sm rounded-lg',
  md: 'h-11 px-5 text-sm rounded-lg',
  lg: 'h-12 px-7 text-base rounded-lg',
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

function base(variant: Variant, size: Size, className?: string) {
  return clsx(
    'inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200',
    'disabled:opacity-50 disabled:pointer-events-none',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
}: BaseProps & { href: string }) {
  return (
    <Link href={href} className={base(variant, size, className)}>
      {children}
    </Link>
  );
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: BaseProps & ComponentProps<'button'>) {
  return (
    <button className={base(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}