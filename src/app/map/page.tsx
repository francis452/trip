import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, MapPin } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { attractions } from '@/lib/attractions';
import { TYPE_LABEL } from '@/lib/constants';

export const metadata: Metadata = {
  title: '地图视图',
  description: '在中国地图上浏览十大旅行景点的位置分布，点击标记查看详细攻略。',
  alternates: { canonical: '/map/' },
};

// 简易等距圆柱投影，用于示意图排布
const BOUNDS = { minLng: 83, maxLng: 122, minLat: 25, maxLat: 42 };
const W = 900;
const H = 560;

function project(lat: number, lng: number) {
  const x = ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * W;
  const y = ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * H;
  return { x, y };
}

export default function MapPage() {
  const points = attractions.map((a) => ({ a, ...project(a.geo.lat, a.geo.lng) }));

  return (
    <div className="container-page py-8">
      <Breadcrumb items={[{ href: '/', label: '首页' }, { label: '地图视图' }]} />

      <header className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">地图视图</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
          十大景点在地理上的分布。示意图基于经纬度等距投影绘制，
          实际导航请使用下方各景点提供的地图 App 入口。
        </p>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="card overflow-hidden p-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full"
            role="img"
            aria-label="十大旅行景点位置示意图"
          >
            <defs>
              <pattern id="mgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M40 0H0V40" fill="none" stroke="#EDEAE4" strokeWidth="1" />
              </pattern>
              <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EFF5F3" />
                <stop offset="100%" stopColor="#E4EEEA" />
              </linearGradient>
            </defs>

            <rect width={W} height={H} fill="url(#sea)" />
            <rect width={W} height={H} fill="url(#mgrid)" />

            {/* 示意性的中国轮廓 */}
            <path
              d="M118 78 C 210 44, 330 40, 430 66 C 520 88, 600 74, 660 112 C 712 145, 706 210, 660 248 C 618 284, 560 296, 508 330 C 470 354, 462 402, 420 424 C 372 448, 330 438, 296 406 C 258 372, 232 330, 190 296 C 142 258, 118 210, 106 160 C 98 128, 104 96, 118 78 Z"
              fill="#F6F4F0"
              stroke="#E5E2DC"
              strokeWidth="2"
            />

            {points.map(({ a, x, y }) => (
              <g key={a.slug}>
                <circle cx={x} cy={y} r="15" fill="#1F6F5C" opacity="0.12" />
                <circle cx={x} cy={y} r="6" fill="#1F6F5C" stroke="#FFFFFF" strokeWidth="2" />
                <text
                  x={x}
                  y={y - 20}
                  textAnchor="middle"
                  fontSize="13"
                  fill="#1C1C1A"
                  fontWeight="500"
                >
                  {a.shortName}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div>
          <ul className="space-y-2">
            {attractions.map((a) => {
              const { x, y } = project(a.geo.lat, a.geo.lng);
              return (
                <li key={a.slug}>
                  <Link
                    href={`/attractions/${a.slug}/`}
                    className="card card-hover flex items-center gap-3 p-3.5"
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-num text-xs font-semibold text-primary"
                      aria-hidden
                    >
                      {Math.round(x)},{Math.round(y)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{a.name}</span>
                      <span className="block text-xs text-ink-faint">
                        {a.region.province} · {a.region.city} · {TYPE_LABEL[a.type]}
                      </span>
                    </span>
                    <ExternalLink size={15} className="shrink-0 text-ink-faint" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="mt-4 flex items-start gap-2 rounded-lg bg-canvas-subtle p-3.5 text-xs leading-relaxed text-ink-faint">
            <MapPin size={13} className="mt-0.5 shrink-0" aria-hidden />
            本图为示意性投影，不具备导航精度。进入各景点详情页可获取高德 / 百度地图的精确导航入口。
          </p>
        </div>
      </div>
    </div>
  );
}