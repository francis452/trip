import raw from '@/content/generated/attractions.json';
import type { Attraction } from '@/types/attraction';

export const attractions: Attraction[] = (raw as Attraction[]).slice().sort((a, b) => a.order - b.order);

export function getAttraction(slug: string): Attraction | undefined {
  return attractions.find((a) => a.slug === slug);
}

export function getAllSlugs(): string[] {
  return attractions.map((a) => a.slug);
}

export function getRelated(a: Attraction): Attraction[] {
  return a.related
    .map((r) => getAttraction(r.slug))
    .filter((x): x is Attraction => Boolean(x));
}

/** 上一站 / 下一站 */
export function getNeighbours(slug: string): { prev?: Attraction; next?: Attraction } {
  const i = attractions.findIndex((a) => a.slug === slug);
  if (i < 0) return {};
  return {
    prev: i > 0 ? attractions[i - 1] : undefined,
    next: i < attractions.length - 1 ? attractions[i + 1] : undefined,
  };
}

/** 按省份分组，用于首页「按地区浏览」 */
export function groupByProvince(list: Attraction[] = attractions): { province: string; items: Attraction[] }[] {
  const map = new Map<string, Attraction[]>();
  for (const a of list) {
    const arr = map.get(a.region.province) ?? [];
    arr.push(a);
    map.set(a.region.province, arr);
  }
  return Array.from(map.entries())
    .map(([province, items]) => ({ province, items }))
    .sort((a, b) => b.items.length - a.items.length || a.province.localeCompare(b.province, 'zh'));
}