'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { DETAIL_TABS, type DetailTabId } from '@/lib/constants';

const VALID = DETAIL_TABS.map((t) => t.id) as DetailTabId[];

function readHash(): DetailTabId {
  if (typeof window === 'undefined') return 'guide';
  const raw = window.location.hash.replace('#', '').split('?')[0];
  return (VALID as string[]).includes(raw) ? (raw as DetailTabId) : 'guide';
}

export type TabPanels = Record<DetailTabId, React.ReactNode>;

/**
 * Tab 外壳。
 * 四个面板由服务端组件渲染后通过 panels 属性传入，
 * 客户端只负责切换可见性 —— 攻略正文不进客户端 JS 包，SEO 与打印均不受影响。
 */
export function TabShell({ panels }: { panels: TabPanels }) {
  const [active, setActive] = useState<DetailTabId>('guide');

  useEffect(() => {
    setActive(readHash());
    const onHashChange = () => setActive(readHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  function select(id: DetailTabId) {
    setActive(id);
    const next = `#${id}`;
    if (window.location.hash !== next) window.history.replaceState(null, '', next);
  }

  return (
    <div id="guide-tabs" data-active-tab={active}>
      <div
        role="tablist"
        aria-label="攻略内容分区"
        className="hide-scrollbar -mx-4 flex gap-1 overflow-x-auto border-b border-line px-4 sm:mx-0 sm:px-0 no-print"
      >
        {DETAIL_TABS.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(tab.id)}
              onKeyDown={(e) => {
                if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                e.preventDefault();
                const i = VALID.indexOf(tab.id);
                const next = VALID[(i + (e.key === 'ArrowRight' ? 1 : VALID.length - 1)) % VALID.length];
                select(next);
                document.getElementById(`tab-${next}`)?.focus();
              }}
              className={clsx(
                'shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors',
                selected
                  ? 'border-primary text-primary'
                  : 'border-transparent text-ink-muted hover:text-ink',
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="pt-8">
        {DETAIL_TABS.map((tab) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            data-panel={tab.id}
            hidden={active !== tab.id}
            className="print-block"
          >
            {panels[tab.id]}
          </div>
        ))}
      </div>
    </div>
  );
}
