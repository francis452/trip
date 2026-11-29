import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { Hero } from '@/components/home/Hero';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { RegionGrid } from '@/components/home/RegionGrid';
import { SeasonPicker } from '@/components/home/SeasonPicker';
import { PlannerBar } from '@/components/home/PlannerBar';
import { AttractionCard } from '@/components/attraction/AttractionCard';
import { Section } from '@/components/ui/Section';
import { attractions } from '@/lib/attractions';

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="container-page space-y-16 py-14 sm:space-y-20 sm:py-16">
        <Section
          id="ranking"
          title="中国十大旅行景点"
          desc="每个景点都整理成一份可以直接照着执行的完整攻略"
          action={
            <Link
              href="/attractions/"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              查看全部榜单
              <ArrowRight size={15} aria-hidden />
            </Link>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.map((a, i) => (
              <AttractionCard key={a.slug} a={a} rank={i + 1} />
            ))}
          </div>
        </Section>

        <Section id="plan" title="开始规划" desc="搜索你想去的地方，或随便看看">
          <PlannerBar slugs={attractions.map((a) => a.slug)} />
        </Section>

        <Section
          id="categories"
          title="按类型浏览"
          desc="古迹看历史，自然看山水，名山看云海"
        >
          <CategoryGrid />
        </Section>

        <Section id="regions" title="按地区浏览" desc="按省份找到你的下一站">
          <RegionGrid />
        </Section>

        <Section
          id="seasons"
          title="按季节推荐"
          desc="每个季节都有最值得去的地方，右侧标注景点所在省份"
        >
          <SeasonPicker />
        </Section>

        <section className="card overflow-hidden">
          <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <h2 className="section-title">第一次用？先看这份完整攻略</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                以九寨沟为例：最佳游玩时间标到了具体月份，门票预约写清了提前天数与渠道，
                多套路线拆成了可执行的时间轴，核心打卡点各附机位建议，
                再加上美食、住宿与 5 类避坑贴士 —— 照着走就行。
              </p>
              <Link
                href="/attractions/jiuzhaigou/"
                className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-white hover:bg-primary-dark"
              >
                查看九寨沟攻略
                <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
            <ul className="grid gap-2 text-sm text-ink-muted">
              {[
                '最佳游玩时间 · 12 个月适宜度 + 四季详解',
                '交通指南 · 大交通 + 当地接驳',
                '门票与预约 · 价格表、渠道、免票政策',
                '游玩路线 · 2–3 套可执行时间轴',
                '核心打卡点 · 位置、时长、拍照机位',
                '美食与住宿 · 分区推荐 + 避坑',
                '实用贴士 · 装备、天气、安全、礼仪、避坑',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <MapPin size={13} className="mt-1 shrink-0 text-primary" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}