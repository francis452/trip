import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { AttractionsExplorer, type AttractionSummary } from '@/components/attractions/AttractionsExplorer';
import { attractions } from '@/lib/attractions';

export const metadata: Metadata = {
  title: '中国十大旅行景点榜单',
  description:
    '按类型、省份与季节筛选中国十大旅行景点，查看每个景点的最佳时间、交通、门票、路线与实用贴士。',
  alternates: { canonical: '/attractions/' },
};

export default function AttractionsPage() {
  const items: AttractionSummary[] = attractions.map((a) => ({
    slug: a.slug,
    name: a.name,
    shortName: a.shortName,
    tagline: a.tagline,
    type: a.type,
    region: a.region,
    cover: a.cover,
    highlights: a.highlights,
    checkpoints: a.checkpoints.map(({ name }) => ({ name })),
    stats: a.stats,
    bestTime: { monthly: a.bestTime.monthly },
    order: a.order,
  }));

  const provinces = Array.from(new Set(attractions.map((a) => a.region.province))).sort((x, y) =>
    x.localeCompare(y, 'zh'),
  );

  return (
    <div className="container-page py-8">
      <Breadcrumb items={[{ href: '/', label: '首页' }, { label: '景点榜单' }]} />

      <header className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">景点榜单</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
          中国十大旅行景点完整清单。按类型、省份与适宜季节筛选，或直接搜索地名与玩法关键词。
        </p>
      </header>

      <div className="mt-8">
        <AttractionsExplorer items={items} provinces={provinces} />
      </div>
    </div>
  );
}
