import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarCheck, MapPin, Sparkles } from 'lucide-react';

import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { AnchorNav } from '@/components/attraction/AnchorNav';
import { TabShell } from '@/components/attraction/TabShell';
import { ContentBlock } from '@/components/attraction/ContentBlock';
import { InfoStatsBar } from '@/components/attraction/InfoStatsBar';
import { MonthlySuitability } from '@/components/attraction/MonthlySuitability';
import { SeasonGuideSection } from '@/components/attraction/SeasonGuideSection';
import { ItineraryTimeline } from '@/components/attraction/ItineraryTimeline';
import { CheckpointList } from '@/components/attraction/CheckpointList';
import { TransportOptionList } from '@/components/attraction/TransportSection';
import { TicketTable } from '@/components/attraction/TicketTable';
import { FoodSection } from '@/components/attraction/FoodSection';
import { HotelSection } from '@/components/attraction/HotelSection';
import { TipsSection } from '@/components/attraction/TipsSection';
import { PracticalInfoSection } from '@/components/attraction/PracticalInfoSection';
import { AttractionMap } from '@/components/attraction/AttractionMap';
import { RelatedAttractions } from '@/components/attraction/RelatedAttractions';
import { GalleryLightbox } from '@/components/attraction/GalleryLightbox';
import { PhotoCredits } from '@/components/attraction/PhotoCredits';
import { FavoriteButton } from '@/components/attraction/FavoriteButton';
import { ShareButtons } from '@/components/attraction/ShareButtons';
import { Rating } from '@/components/ui/Rating';
import { Tag } from '@/components/ui/Tag';

import { attractions, getAttraction, getNeighbours } from '@/lib/attractions';
import { attractionJsonLd, attractionMetadata } from '@/lib/seo';
import { SEASON_LABEL, TYPE_LABEL } from '@/lib/constants';

export function generateStaticParams() {
  return attractions.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getAttraction(slug);
  if (!a) return { title: '景点不存在' };
  return attractionMetadata(a);
}

export default async function AttractionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getAttraction(slug);
  if (!a) notFound();

  const { prev, next } = getNeighbours(slug);
  const pageUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://francis452.github.io/trip'}/attractions/${a.slug}/`;

  const guidePanel = (
    <div className="space-y-12">
      <ContentBlock
        title="最佳游玩时间"
        desc="点击月份查看当月游览建议；色阶越深代表体验越佳"
      >
        <MonthlySuitability monthly={a.bestTime.monthly} />
        {a.bestTime.recommendedWindows.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {a.bestTime.recommendedWindows.map((w) => (
              <span key={w} className="tag bg-accent/10 text-accent">
                推荐时段：{w}
              </span>
            ))}
          </div>
        ) : null}
        <div className="mt-8">
          <h3 className="font-semibold">四季详解</h3>
          <div className="mt-4">
            <SeasonGuideSection seasons={a.bestTime.seasons} />
          </div>
        </div>
      </ContentBlock>

      <ContentBlock
        title="游玩路线"
        desc="每套方案都按时间轴拆解，可直接照着走"
      >
        <ItineraryTimeline itineraries={a.itineraries} />
      </ContentBlock>

      <ContentBlock
        title="核心打卡点"
        desc="位置、建议停留时长与拍照机位，一次收齐"
      >
        <CheckpointList checkpoints={a.checkpoints} />
      </ContentBlock>
    </div>
  );

  const transportPanel = (
    <div className="space-y-12">
      <ContentBlock title="交通指南" desc="怎么到景区，以及到了之后怎么走">
        <div className="space-y-8">
          <TransportOptionList
            title="到达交通"
            desc="从各地前往景区的主要方式"
            options={a.transport.arrival}
          />
          <TransportOptionList
            title="当地交通"
            desc="景区内外及园区内的接驳方式"
            options={a.transport.local}
          />
        </div>
      </ContentBlock>

      <ContentBlock
        title="门票与预约"
        desc="价格、预约渠道、免票政策 —— 出行前务必核对官方最新公告"
      >
        <TicketTable a={a} />
      </ContentBlock>
    </div>
  );

  const stayPanel = (
    <div className="space-y-12">
      <ContentBlock title="美食推荐" desc="按区域整理，附带避坑提示">
        <FoodSection food={a.food} />
      </ContentBlock>

      <ContentBlock title="住宿建议" desc="选哪个区域住，订什么档次">
        <HotelSection hotels={a.hotels} />
      </ContentBlock>
    </div>
  );

  const tipsPanel = (
    <div className="space-y-12">
      <ContentBlock title="实用贴士" desc="装备、天气、安全、礼仪与避坑，出发前看一遍">
        <TipsSection tips={a.tips} />
      </ContentBlock>

      <ContentBlock title="实用信息" desc="开放时间、地址、咨询电话与官方入口">
        <PracticalInfoSection info={a.practical} />
      </ContentBlock>
    </div>
  );

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(attractionJsonLd(a)) }}
      />

      {/* Hero */}
      <div className="relative isolate overflow-hidden bg-canvas-subtle">
        <div className="absolute inset-0 -z-10">
          <Image
            src={a.cover.src}
            alt={a.cover.alt}
            width={a.cover.width}
            height={a.cover.height}
            priority
            className="h-full w-full object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/25" />
        </div>

        <div className="container-page pt-6">
          <div className="[&_a]:text-white/85 [&_a:hover]:text-white [&_ol]:text-white/70 [&_span]:text-white/70">
            <Breadcrumb
              items={[
                { href: '/', label: '首页' },
                { href: '/attractions/', label: '景点榜单' },
                { label: a.name },
              ]}
            />
          </div>
        </div>

        <div className="container-page pb-10 pt-6 sm:pb-14 sm:pt-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="tag bg-white/15 text-white backdrop-blur">{TYPE_LABEL[a.type]}</span>
              <span className="tag bg-white/15 text-white backdrop-blur">
                <MapPin size={11} aria-hidden />
                {a.region.province} · {a.region.city}
              </span>
              <span className="tag bg-white/15 text-white backdrop-blur">
                <CalendarCheck size={11} aria-hidden />
                建议 {a.stats.suggestedDays} 天
              </span>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur">
                最佳 {SEASON_LABEL[a.stats.bestSeason]}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {a.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">{a.tagline}</p>

            <div className="mt-4">
              <Rating value={a.stats.rating} size={16} />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <FavoriteButton slug={a.slug} name={a.name} />
              <ShareButtons title={`${a.name}攻略`} url={pageUrl} />
            </div>
          </div>
        </div>
      </div>

      <div className="container-page">
        {/* 核心数据条 */}
        <div className="relative z-10 -mt-6 sm:-mt-8">
          <InfoStatsBar a={a} />
        </div>

        {/* 锚点导航 */}
        <AnchorNav />

        {/* 导语 */}
        <div className="mt-8 max-w-prose">
          <p className="text-[15px] leading-[1.9] text-ink sm:text-base">{a.intro}</p>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-faint">
            <CalendarCheck size={12} aria-hidden />
            攻略整理日期：{a.lastVerified}（门票与预约规则请以官方最新公告为准）
          </p>
        </div>

        {/* 亮点速览 */}
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <Sparkles size={17} className="text-accent" aria-hidden />
            亮点速览
          </h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {a.highlights.map((h, i) => (
              <li key={i} className="card flex gap-3 p-4">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent/12 font-num text-xs font-bold text-accent">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-ink">{h}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 图集 */}
        <section className="mt-12">
          <h2 className="text-lg font-semibold tracking-tight">景点图集</h2>
          <p className="mt-1 text-sm text-ink-muted">点击任意图片可放大查看</p>
          <div className="mt-4">
            <GalleryLightbox images={a.gallery} name={a.name} />
            <PhotoCredits images={[a.cover, ...a.gallery]} />
          </div>
        </section>

        {/* Tab 内容 */}
        <div className="mt-12">
          <TabShell
            panels={{
              guide: guidePanel,
              transport: transportPanel,
              stay: stayPanel,
              tips: tipsPanel,
            }}
          />
        </div>

        {/* 地图 */}
        <section className="mt-16">
          <h2 className="text-lg font-semibold tracking-tight">位置与交通</h2>
          <p className="mt-1 text-sm text-ink-muted">坐标、地址与导航入口</p>
          <div className="mt-4">
            <AttractionMap a={a} />
          </div>
        </section>

        {/* 周边联动 */}
        {a.related.length > 0 ? (
          <section className="mt-16">
            <h2 className="text-lg font-semibold tracking-tight">周边联动</h2>
            <p className="mt-1 text-sm text-ink-muted">顺路可以一起走的地方</p>
            <div className="mt-4">
              <RelatedAttractions a={a} />
            </div>
          </section>
        ) : null}

        {/* 上下站导航 */}
        <nav className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2" aria-label="相邻景点">
          {prev ? (
            <Link href={`/attractions/${prev.slug}/`} className="card card-hover flex items-center gap-3 p-4">
              <ArrowLeft size={18} className="shrink-0 text-ink-faint" aria-hidden />
              <span className="min-w-0">
                <span className="block text-xs text-ink-faint">上一个景点</span>
                <span className="block truncate font-medium">{prev.name}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/attractions/${next.slug}/`}
              className="card card-hover flex items-center justify-end gap-3 p-4 text-right"
            >
              <span className="min-w-0">
                <span className="block text-xs text-ink-faint">下一个景点</span>
                <span className="block truncate font-medium">{next.name}</span>
              </span>
              <ArrowRight size={18} className="shrink-0 text-ink-faint" aria-hidden />
            </Link>
          ) : null}
        </nav>

        <p className="mt-10 rounded-lg bg-canvas-subtle p-4 text-xs leading-relaxed text-ink-faint">
          免责声明：以上门票价格、开放时间与预约规则为编写时的参考信息，
          <strong className="font-medium text-ink-muted">仅供参考，以景区官方最新公告为准</strong>。
          出行前请通过官方渠道核实，并留意临时调整。本文内容整理日期 {a.lastVerified}。
        </p>
      </div>
    </article>
  );
}
