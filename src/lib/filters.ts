import type { Attraction, AttractionType, Season, SuitabilityLevel } from '@/types/attraction';

type SearchableAttraction = Pick<Attraction,
  'name' | 'shortName' | 'tagline' | 'region' | 'type' | 'highlights'> & {
  checkpoints: Pick<Attraction['checkpoints'][number], 'name'>[];
};
type FilterableAttraction = SearchableAttraction & {
  bestTime: Pick<Attraction['bestTime'], 'monthly'>;
};

export interface FilterState {
  q: string;
  types: AttractionType[];
  provinces: string[];
  seasons: Season[];
}

export const EMPTY_FILTERS: FilterState = { q: '', types: [], provinces: [], seasons: [] };

/** 某个景点是否在给定月份属于「适合」档位（>= 3） */
export function isGoodSeason(a: Pick<FilterableAttraction, 'bestTime'>, season: Season): boolean {
  const map: Record<Season, number[]> = {
    spring: [3, 4, 5],
    summer: [6, 7, 8],
    autumn: [9, 10, 11],
    winter: [12, 1, 2],
  };
  // 季内任一月份达到「适宜」及以上即视为该季可去
  return a.bestTime.monthly.some(
    (m) => map[season].includes(m.month) && (m.level as SuitabilityLevel) >= 3,
  );
}

/** 关键词匹配：名称 / 省份 / 城市 / 玩法关键词 */
export function matchKeyword(a: SearchableAttraction, q: string): boolean {
  const kw = q.trim().toLowerCase();
  if (!kw) return true;
  const haystack = [
    a.name,
    a.shortName,
    a.tagline,
    a.region.province,
    a.region.city,
    a.region.address,
    a.type,
    ...a.highlights,
    ...a.checkpoints.map((c) => c.name),
  ]
    .join(' ')
    .toLowerCase();
  return kw.split(/\s+/).every((part) => haystack.includes(part));
}

export function filterAttractions<T extends FilterableAttraction>(
  list: T[],
  state: FilterState,
): T[] {
  return list.filter((a) => {
    if (!matchKeyword(a, state.q)) return false;
    if (state.types.length && !state.types.includes(a.type)) return false;
    if (state.provinces.length && !state.provinces.includes(a.region.province)) return false;
    if (state.seasons.length) {
      const hit = state.seasons.some((s) => isGoodSeason(a, s));
      if (!hit) return false;
    }
    return true;
  });
}

export type SortId = 'recommended' | 'rating' | 'days' | 'popularity';

export function sortAttractions<T extends Pick<Attraction, 'stats' | 'order'>>(list: T[], sort: SortId): T[] {
  const arr = list.slice();
  switch (sort) {
    case 'rating':
      return arr.sort((a, b) => b.stats.rating - a.stats.rating || a.order - b.order);
    case 'days':
      return arr.sort((a, b) => a.stats.suggestedDays - b.stats.suggestedDays || a.order - b.order);
    case 'popularity':
      return arr.sort((a, b) => b.stats.rating * 10 - a.stats.rating * 10 || a.order - b.order);
    case 'recommended':
    default:
      return arr.sort((a, b) => a.order - b.order);
  }
}

/** 筛选状态 ↔ URL query */
export function filtersToParams(state: FilterState): URLSearchParams {
  const p = new URLSearchParams();
  if (state.q) p.set('q', state.q);
  if (state.types.length) p.set('type', state.types.join(','));
  if (state.provinces.length) p.set('province', state.provinces.join(','));
  if (state.seasons.length) p.set('season', state.seasons.join(','));
  return p;
}

export function paramsToFilters(p: URLSearchParams): FilterState {
  const split = (v: string | null) => (v ? v.split(',').filter(Boolean) : []);
  return {
    q: p.get('q') ?? '',
    types: split(p.get('type')) as AttractionType[],
    provinces: split(p.get('province')),
    seasons: split(p.get('season')) as Season[],
  };
}
