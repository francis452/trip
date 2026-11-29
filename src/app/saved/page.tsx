import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { SavedList } from '@/components/attractions/SavedList';
import type { AttractionSummary } from '@/components/attractions/AttractionsExplorer';
import { attractions } from '@/lib/attractions';

export const metadata: Metadata = {
  title: '我的收藏',
  description: '你收藏的中国十大旅行景点，集中查看攻略。',
  alternates: { canonical: '/saved/' },
};

export default function SavedPage() {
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

  return (
    <div className="container-page py-8">
      <Breadcrumb items={[{ href: '/', label: '首页' }, { label: '我的收藏' }]} />

      <header>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">我的收藏</h1>
        <p className="mt-2 text-sm text-ink-muted">
          收藏保存在本机浏览器中，出发前可以在这里集中查看。
        </p>
      </header>

      <div className="mt-8">
        <SavedList items={items} />
      </div>
    </div>
  );
}
