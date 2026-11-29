'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import clsx from 'clsx';
import { getFavorites, toggleFavorite } from '@/lib/favorites';

export function FavoriteButton({ slug, name }: { slug: string; name: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(getFavorites().includes(slug));
  }, [slug]);

  return (
    <button
      onClick={() => setOn(toggleFavorite(slug))}
      aria-pressed={on}
      className={clsx(
        'inline-flex h-11 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors',
        on
          ? 'border-accent bg-accent/10 text-accent'
          : 'border-line bg-white text-ink hover:border-primary hover:text-primary',
      )}
    >
      <Heart size={16} className={on ? 'fill-accent' : ''} aria-hidden />
      {on ? '已收藏' : '收藏'}
      <span className="sr-only">{name}</span>
    </button>
  );
}