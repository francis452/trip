'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Compass, Heart, Menu, Search, X } from 'lucide-react';
import clsx from 'clsx';
import { Drawer } from '@/components/ui/Drawer';
import { getFavorites } from '@/lib/favorites';

const NAV = [
  { href: '/', label: '首页' },
  { href: '/attractions/', label: '景点榜单' },
  { href: '/map/', label: '地图' },
  { href: '/saved/', label: '我的收藏' },
  { href: '/about/', label: '关于' },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');
  const [favCount, setFavCount] = useState(0);

  useEffect(() => {
    const sync = () => setFavCount(getFavorites().length);
    sync();
    window.addEventListener('trip:favorites-changed', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('trip:favorites-changed', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const target = q.trim() ? `/attractions/?q=${encodeURIComponent(q.trim())}` : '/attractions/';
    router.push(target);
    setSearchOpen(false);
  }

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, ''));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur no-print">
      <div className="container-page flex h-16 items-center gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <Compass size={19} />
          </span>
          <span className="hidden sm:inline">Trip 旅行攻略</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive(item.href)
                  ? 'bg-primary/10 text-primary'
                  : 'text-ink-muted hover:bg-canvas-subtle hover:text-ink',
              )}
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <form onSubmit={submitSearch} className="hidden lg:block">
            <div className="relative">
              <Search
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
              />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="搜索景点 / 城市 / 玩法"
                aria-label="全站搜索"
                className="h-10 w-56 rounded-lg border border-line bg-canvas-subtle pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:bg-white"
              />
            </div>
          </form>

          <Link
            href="/saved/"
            className="relative flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted hover:bg-canvas-subtle hover:text-ink"
            aria-label={`我的收藏${favCount ? `（${favCount}）` : ''}`}
          >
            <Heart size={19} />
            {favCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 font-num text-[10px] font-semibold text-white">
                {favCount}
              </span>
            ) : null}
          </Link>

          <button
            onClick={() => setSearchOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted hover:bg-canvas-subtle hover:text-ink lg:hidden"
            aria-label="搜索"
          >
            <Search size={19} />
          </button>

          <button
            onClick={() => setMenuOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted hover:bg-canvas-subtle hover:text-ink md:hidden"
            aria-label="打开菜单"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} title="导航">
        <nav className="flex flex-col gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'rounded-lg px-3 py-3 text-sm font-medium',
                isActive(item.href) ? 'bg-primary/10 text-primary' : 'text-ink hover:bg-canvas-subtle',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Drawer>

      <Drawer open={searchOpen} onClose={() => setSearchOpen(false)} title="搜索景点">
        <form onSubmit={submitSearch}>
          <div className="relative">
            <Search
              size={18}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="景点 / 城市 / 玩法关键词"
              aria-label="搜索关键词"
              autoFocus
              className="h-12 w-full rounded-lg border border-line bg-canvas-subtle pl-11 pr-3 text-base outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <button
            type="submit"
            className="mt-4 h-12 w-full rounded-lg bg-primary text-base font-medium text-white hover:bg-primary-dark"
          >
            搜索
          </button>
        </form>
      </Drawer>
    </header>
  );
}