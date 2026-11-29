import { ExternalLink, MapPin } from 'lucide-react';
import type { Attraction } from '@/types/attraction';

export function AttractionMap({ a }: { a: Attraction }) {
  const { lat, lng } = a.geo;
  const amap = `https://uri.amap.com/marker?position=${lng},${lat}&name=${encodeURIComponent(a.name)}`;
  const baidu = `https://api.map.baidu.com/marker?location=${lat},${lng}&title=${encodeURIComponent(a.name)}&content=${encodeURIComponent(a.region.address)}&output=html`;

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="card flex flex-col justify-between p-5 lg:col-span-1">
        <div>
          <h3 className="flex items-center gap-2 font-semibold">
            <MapPin size={16} className="text-primary" aria-hidden />
            位置信息
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{a.region.address}</p>
          <p className="mt-3 font-num text-xs text-ink-faint">
            坐标 {lat.toFixed(4)}°N, {lng.toFixed(4)}°E
          </p>
          <p className="mt-1 text-xs text-ink-faint">
            {a.region.province} · {a.region.city}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={amap}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-sm font-medium text-ink hover:border-primary hover:text-primary"
          >
            高德地图
            <ExternalLink size={13} aria-hidden />
          </a>
          <a
            href={baidu}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-sm font-medium text-ink hover:border-primary hover:text-primary"
          >
            百度地图
            <ExternalLink size={13} aria-hidden />
          </a>
        </div>
      </div>

      <div className="card relative overflow-hidden lg:col-span-2">
        {/* 无地图 Key 时的降级示意：以坐标网格 + 相对位置表达 */}
        <div
          className="relative h-full min-h-[260px] w-full bg-canvas-subtle"
          role="img"
          aria-label={`${a.name}位置示意图`}
        >
          <svg
            viewBox="0 0 400 260"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden
          >
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M40 0H0V40" fill="none" stroke="#E5E2DC" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="400" height="260" fill="url(#grid)" />
            <path
              d="M-10 200 C 70 170, 120 215, 190 185 S 320 140, 410 165 L410 270 L-10 270 Z"
              fill="#D8E4DE"
            />
            <path
              d="M-10 232 C 80 210, 140 245, 210 220 S 330 185, 410 205 L410 270 L-10 270 Z"
              fill="#C7D9C0"
            />
            <circle cx="200" cy="118" r="26" fill="#1F6F5C" opacity="0.12" />
            <circle cx="200" cy="118" r="9" fill="#1F6F5C" />
            <circle cx="200" cy="118" r="9" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          </svg>

          <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-2 text-xs text-ink-muted shadow-card backdrop-blur">
            位置示意图 · 点击上方按钮在地图 App 中导航
          </div>
        </div>
      </div>
    </div>
  );
}