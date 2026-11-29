import Link from 'next/link';
import { Compass } from 'lucide-react';
import { SITE } from '@/lib/constants';
import { attractions } from '@/lib/attractions';

export function Footer() {
  const year = 2026;
  return (
    <footer className="mt-20 border-t border-line bg-canvas-subtle no-print">
      <div className="container-page py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <Compass size={17} />
              </span>
              {SITE.name}
            </div>
            <p className="mt-3 text-sm text-ink-muted">
              收录中国十大旅行景点的完整攻略：交通、门票、路线、打卡点与实用贴士。
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold">景点导览</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              {attractions.slice(0, 6).map((a) => (
                <li key={a.slug}>
                  <Link href={`/attractions/${a.slug}/`} className="hover:text-primary">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">更多景点</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              {attractions.slice(6).map((a) => (
                <li key={a.slug}>
                  <Link href={`/attractions/${a.slug}/`} className="hover:text-primary">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">关于</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              <li>
                <Link href="/about/" className="hover:text-primary">
                  关于本站
                </Link>
              </li>
              <li>
                <Link href="/attractions/" className="hover:text-primary">
                  景点榜单
                </Link>
              </li>
              <li>
                <Link href="/map/" className="hover:text-primary">
                  地图视图
                </Link>
              </li>
              <li>
                <Link href="/saved/" className="hover:text-primary">
                  我的收藏
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-6 text-xs leading-relaxed text-ink-faint">
          <p>
            免责声明：本站门票价格、开放时间与预约规则均为编写时的参考信息，
            <strong className="font-medium text-ink-muted">仅供参考，以官方最新公告为准</strong>；
            出行前请务必前往景区官方渠道核实。
          </p>
          <p className="mt-2">
            © {year} {SITE.name} ·{' '}
            <Link href="/photo-credits/" className="underline hover:text-primary">照片来源与授权</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
