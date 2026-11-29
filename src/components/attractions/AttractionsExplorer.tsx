'use client';

import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import clsx from 'clsx';
import type { Attraction } from '@/types/attraction';
import { Drawer } from '@/components/ui/Drawer';
import { AttractionCard } from '@/components/attraction/AttractionCard';
import {
  EMPTY_FILTERS,
  filterAttractions,
  filtersToParams,
  matchKeyword,
  paramsToFilters,
  sortAttractions,
  type FilterState,
  type SortId,
} from '@/lib/filters';
import { SEASON_LABEL, SEASON_ORDER, SORT_OPTIONS, TYPE_LABEL, TYPE_ORDER } from '@/lib/constants';

/** 列表页只需要摘要字段，避免把完整攻略数据塞进客户端包 */
export type AttractionSummary = Pick<Attraction,
  'slug' | 'name' | 'shortName' | 'tagline' | 'type' | 'region' |
  'cover' | 'highlights' | 'stats' | 'order'> & {
  bestTime: Pick<Attraction['bestTime'], 'monthly'>;
  checkpoints: Pick<Attraction['checkpoints'][number], 'name'>[];
};

export function AttractionsExplorer({
  items,
  provinces,
}: {
  items: AttractionSummary[];
  provinces: string[];
}) {
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SortId>('recommended');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [ready, setReady] = useState(false);

  // 从 URL 读取初始筛选条件（静态导出下在挂载后同步，避免 useSearchParams 的 bailout）
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setFilters(paramsToFilters(p));
    const s = p.get('sort') as SortId | null;
    if (s && SORT_OPTIONS.some((o) => o.id === s)) setSort(s);
    setReady(true);
  }, []);

  // 筛选状态同步回 URL
  useEffect(() => {
    if (!ready) return;
    const p = filtersToParams(filters);
    if (sort !== 'recommended') p.set('sort', sort);
    const qs = p.toString();
    const next = qs ? `?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', next);
  }, [filters, sort, ready]);

  const results = useMemo(() => {
    const filtered = filterAttractions(items, filters);
    return sortAttractions(filtered, sort);
  }, [items, filters, sort]);

  const suggestions = useMemo(() => {
    if (!filters.q.trim()) return [];
    return items
      .filter((a) => matchKeyword(a, filters.q))
      .slice(0, 6)
      .map((a) => ({ slug: a.slug, name: a.name, province: a.region.province }));
  }, [items, filters.q]);

  function toggle<T extends string>(list: T[], value: T): T[] {
    return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
  }

  const activeCount =
    filters.types.length + filters.provinces.length + filters.seasons.length + (filters.q ? 1 : 0);

  const filterPanel = (
    <div className="space-y-6">
      <FilterGroup title="景点类型">
        {TYPE_ORDER.map((t) => (
          <FilterChip
            key={t}
            active={filters.types.includes(t)}
            onClick={() => setFilters((f) => ({ ...f, types: toggle(f.types, t) }))}
          >
            {TYPE_LABEL[t]}
          </FilterChip>
        ))}
      </FilterGroup>

      <FilterGroup title="所在省份">
        {provinces.map((p) => (
          <FilterChip
            key={p}
            active={filters.provinces.includes(p)}
            onClick={() => setFilters((f) => ({ ...f, provinces: toggle(f.provinces, p) }))}
          >
            {p}
          </FilterChip>
        ))}
      </FilterGroup>

      <FilterGroup title="适宜季节">
        {SEASON_ORDER.map((s) => (
          <FilterChip
            key={s}
            active={filters.seasons.includes(s)}
            onClick={() => setFilters((f) => ({ ...f, seasons: toggle(f.seasons, s) }))}
          >
            {SEASON_LABEL[s]}
          </FilterChip>
        ))}
      </FilterGroup>

      {activeCount > 0 ? (
        <button
          onClick={() => setFilters(EMPTY_FILTERS)}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-line text-sm font-medium text-ink-muted hover:border-primary hover:text-primary"
        >
          <X size={15} aria-hidden />
          清除全部筛选
        </button>
      ) : null}
    </div>
  );

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        {/* 桌面端侧边筛选 */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-20 card p-5">
            <h2 className="mb-4 flex items-center gap-2 font-semibold">
              <SlidersHorizontal size={16} aria-hidden />
              筛选
            </h2>
            {filterPanel}
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="card p-4">
            <div className="relative">
              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint"
                aria-hidden
              />
              <input
                value={filters.q}
                onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
                placeholder="搜索景点名称、省份或玩法关键词"
                aria-label="搜索景点"
                className="h-12 w-full rounded-lg border border-line bg-canvas-subtle pl-11 pr-10 text-sm outline-none transition focus:border-primary focus:bg-white"
              />
              {filters.q ? (
                <button
                  onClick={() => setFilters((f) => ({ ...f, q: '' }))}
                  aria-label="清除搜索"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink"
                >
                  <X size={16} />
                </button>
              ) : null}
            </div>

            {suggestions.length > 0 && filters.q ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <li key={s.slug}>
                    <button
                      onClick={() => setFilters((f) => ({ ...f, q: s.name }))}
                      className="tag bg-primary/10 text-primary hover:bg-primary/15"
                    >
                      {s.name}
                      <span className="text-ink-faint">· {s.province}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <button
                onClick={() => setDrawerOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-line px-3 text-sm font-medium text-ink lg:hidden"
              >
                <SlidersHorizontal size={15} aria-hidden />
                筛选
                {activeCount > 0 ? (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 font-num text-[11px] text-white">
                    {activeCount}
                  </span>
                ) : null}
              </button>

              <span className="text-sm text-ink-muted">共 {results.length} 个景点</span>

              <div className="ml-auto flex items-center gap-1">
                {SORT_OPTIONS.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setSort(o.id)}
                    className={clsx(
                      'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                      sort === o.id ? 'bg-primary/10 text-primary' : 'text-ink-muted hover:text-ink',
                    )}
                    aria-pressed={sort === o.id}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="card mt-6 p-10 text-center">
              <p className="font-medium">没有找到符合条件的景点</p>
              <p className="mt-1 text-sm text-ink-muted">试试放宽筛选条件或换个关键词</p>
              <button
                onClick={() => setFilters(EMPTY_FILTERS)}
                className="mt-5 inline-flex h-10 items-center rounded-lg bg-primary px-5 text-sm font-medium text-white hover:bg-primary-dark"
              >
                清除筛选条件
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((a) => (
                <AttractionCard key={a.slug} a={a} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="筛选景点">
        {filterPanel}
      </Drawer>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-ink-faint">{title}</h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={clsx(
        'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
        active
          ? 'border-primary bg-primary text-white'
          : 'border-line bg-white text-ink-muted hover:border-primary hover:text-primary',
      )}
    >
      {children}
    </button>
  );
}
