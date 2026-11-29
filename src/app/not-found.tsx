import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-num text-5xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-bold tracking-tight">没有找到这个景点</h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
        链接可能已经失效，或者这个景点还没有收录。回到榜单看看其他目的地。
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/attractions/"
          className="inline-flex h-11 items-center rounded-lg bg-primary px-5 text-sm font-medium text-white hover:bg-primary-dark"
        >
          浏览景点榜单
        </Link>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-lg border border-line px-5 text-sm font-medium text-ink hover:border-primary hover:text-primary"
        >
          回到首页
        </Link>
      </div>
    </div>
  );
}