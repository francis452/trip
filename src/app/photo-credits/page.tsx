import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { PhotoCredits } from '@/components/attraction/PhotoCredits';
import { attractions } from '@/lib/attractions';

export const metadata: Metadata = {
  title: '照片来源与授权',
  description: '旅行攻略站实景照片的作者、原始作品和许可协议。',
};

export default function PhotoCreditsPage() {
  return (
    <div className="container-page py-8">
      <Breadcrumb items={[{ href: '/', label: '首页' }, { label: '照片来源与授权' }]} />
      <h1 className="mt-4 text-3xl font-bold">照片来源与授权</h1>
      <p className="mt-3 text-sm text-ink-muted">
        本站实景照片来源于 Wikimedia Commons，按每张照片标注的许可使用。
        照片已居中裁剪为 16:9、缩放并转换为 WebP；改编后的照片沿用原许可。
        首页背景使用黄山封面照片。
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {attractions.map((attraction) => (
          <section key={attraction.slug}>
            <h2 className="font-semibold">{attraction.name}</h2>
            <PhotoCredits images={[attraction.cover, ...attraction.gallery]} />
          </section>
        ))}
      </div>
    </div>
  );
}
