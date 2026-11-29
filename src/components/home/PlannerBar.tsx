'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Heart, Search, Shuffle } from 'lucide-react';

export function PlannerBar({ slugs }: { slugs: string[] }) {
  const router = useRouter();
  const [q, setQ] = useState('');

  function random() {
    const slug = slugs[Math.floor(Math.random() * slugs.length)];
    router.push(`/attractions/${slug}/`);
  }

  return (
    <div className="card p-5">
      <div className="grid gap-4 md:grid-cols-[1fr_auto_auto] md:items-center">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(q.trim() ? `/attractions/?q=${encodeURIComponent(q.trim())}` : '/attractions/');
          }}
          className="relative"
        >
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint"
            aria-hidden
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜索景点、城市或玩法关键词，如「徒步」「古都」"
            aria-label="搜索景点"
            className="h-12 w-full rounded-lg border border-line bg-canvas-subtle pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:bg-white"
          />
        </form>

        <button
          onClick={random}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line px-5 text-sm font-medium text-ink hover:border-primary hover:text-primary"
        >
          <Shuffle size={16} aria-hidden />
          随机逛逛
        </button>

        <button
          onClick={() => router.push('/saved/')}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line px-5 text-sm font-medium text-ink hover:border-primary hover:text-primary"
        >
          <Heart size={16} aria-hidden />
          我的收藏
        </button>
      </div>
    </div>
  );
}