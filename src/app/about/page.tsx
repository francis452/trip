import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export const metadata: Metadata = {
  title: '关于本站',
  description: 'Trip 旅行攻略站点的内容标准、数据来源与免责声明。',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return (
    <div className="container-page py-8">
      <Breadcrumb items={[{ href: '/', label: '首页' }, { label: '关于本站' }]} />

      <header className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">关于本站</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Trip 是一个聚焦中国旅行景点的攻略内容站。我们相信一份好攻略的标准不是「写得漂亮」，
          而是「读完就能出发」。
        </p>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="text-lg font-semibold">内容标准</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
            <li>
              <strong className="font-medium text-ink">结构完整</strong>
              ：每个景点页固定包含 12 个内容模块，从概览到周边联动，字段缺失会在构建时被校验拦截。
            </li>
            <li>
              <strong className="font-medium text-ink">时效可查</strong>
              ：门票、开放时间与预约规则必须标注核对日期，页脚常驻「以官方公告为准」提示。
            </li>
            <li>
              <strong className="font-medium text-ink">可执行</strong>
              ：路线按时间轴拆分到小时，交通给出换乘步骤，打卡点附停留时长与机位建议。
            </li>
            <li>
              <strong className="font-medium text-ink">不回避缺点</strong>
              ：美食推荐中固定包含避坑项，实用贴士覆盖装备、天气、安全、礼仪与避坑五类。
            </li>
          </ul>
        </section>

        <section className="card p-6">
          <h2 className="text-lg font-semibold">数据来源</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
            <li>景区官方售票渠道、官方网站与官方公众号公告</li>
            <li>12306 与各航空公司的时刻与票价参考</li>
            <li>可商用免费图库与自有拍摄素材（图集内标注来源）</li>
            <li>历史气候均值用于季节建议</li>
          </ul>
          <p className="mt-4 rounded-lg bg-accent/8 p-3.5 text-sm leading-relaxed text-accent">
            所有价格与规则均为参考值，出行前请务必通过官方渠道二次核实。
          </p>
        </section>

        <section className="card p-6">
          <h2 className="text-lg font-semibold">收录范围</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            当前版本收录 10 个景点，覆盖历史古迹、自然风光与名山胜境三类，
            分布在北京、陕西、山东、安徽、广西、湖南、四川、西藏与甘肃。
          </p>
          <Link
            href="/attractions/"
            className="mt-4 inline-flex h-10 items-center rounded-lg border border-line px-4 text-sm font-medium text-ink hover:border-primary hover:text-primary"
          >
            查看完整榜单
          </Link>
        </section>

        <section className="card p-6">
          <h2 className="text-lg font-semibold">技术实现</h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
            <li>Next.js 15（App Router）+ TypeScript + Tailwind CSS</li>
            <li>MDX 内容源 + Zod 构建期校验（12 条完整性规则）</li>
            <li>静态导出，零服务器成本，全球 CDN 分发</li>
            <li>结构化数据（TouristAttraction JSON-LD）与自动 sitemap</li>
          </ul>
        </section>
      </div>
    </div>
  );
}