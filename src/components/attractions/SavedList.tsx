'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, Trash2 } from 'lucide-react';
import { AttractionCard } from '@/components/attraction/AttractionCard';
import type { AttractionSummary } from '@/components/attractions/AttractionsExplorer';
import { clearFavorites, getFavorites } from '@/lib/favorites';

export function SavedList({ items }: { items: AttractionSummary[] }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => setSlugs(getFavorites());
    sync();
    setReady(true);
    window.addEventListener('trip:favorites-changed', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('trip:favorites-changed', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const saved = items.filter((a) => slugs.includes(a.slug));

  if (!ready) return null;

  if (saved.length === 0) {
    return (
      <div className="card p-12 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Heart size={24} aria-hidden />
        </span>
        <p className="mt-4 font-medium">还没有收藏任何景点</p>
        <p className="mt-1 text-sm text-ink-muted">在景点详情页点击「收藏」，就能在这里集中查看。</p>
        <Link
          href="/attractions/"
          className="mt-6 inline-flex h-11 items-center rounded-lg bg-primary px-5 text-sm font-medium text-white hover:bg-primary-dark"
        >
          去逛逛景点榜单
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          onClick={() => {
            clearFavorites();
            setSlugs([]);
          }}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-line px-4 text-sm font-medium text-ink-muted hover:border-state-danger hover:text-state-danger"
        >
          <Trash2 size={15} aria-hidden />
          清空收藏
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {saved.map((a) => (
          <AttractionCard key={a.slug} a={a} />
        ))}
      </div>
    </div>
  );
}
