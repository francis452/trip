'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { DETAIL_TABS, type DetailTabId } from '@/lib/constants';

/** 吸顶锚点导航 + 滚动高亮（PRD F-03-2） */
export function AnchorNav() {
  const [active, setActive] = useState<DetailTabId>(DETAIL_TABS[0].id);

  useEffect(() => {
    const sections = DETAIL_TABS.map((t) =>
      document.querySelector<HTMLElement>(`[data-panel="${t.id}"]`),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          const id = (visible[0].target as HTMLElement).dataset.panel as DetailTabId | undefined;
          if (id) setActive(id);
        }
      },
      { rootMargin: '-120px 0px -60% 0px', threshold: [0, 0.1, 0.5] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="页内导航"
      className="sticky top-16 z-30 mt-8 -mx-4 border-b border-line bg-white/95 px-4 backdrop-blur sm:mx-0 sm:px-0 no-print"
    >
      <ul className="hide-scrollbar flex gap-1 overflow-x-auto py-2">
        {DETAIL_TABS.map((tab) => (
          <li key={tab.id}>
            <a
              href={`#${tab.hash}`}
              onClick={(event) => {
                event.preventDefault();
                window.location.hash = tab.hash;
                setActive(tab.id);
                document.getElementById('guide-tabs')?.scrollIntoView({ block: 'start' });
              }}
              className={clsx(
                'block whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                active === tab.id
                  ? 'bg-primary text-white'
                  : 'text-ink-muted hover:bg-canvas-subtle hover:text-ink',
              )}
              aria-current={active === tab.id ? 'true' : undefined}
            >
              {tab.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
