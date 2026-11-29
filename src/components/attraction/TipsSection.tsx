import type { Tip } from '@/types/attraction';
import { TIP_CATEGORY_ICON, TIP_CATEGORY_LABEL, TIP_CATEGORY_ORDER } from '@/lib/constants';

export function TipsSection({ tips }: { tips: Tip[] }) {
  const grouped = TIP_CATEGORY_ORDER.map((cat) => ({
    cat,
    items: tips.filter((t) => t.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {grouped.map(({ cat, items }) => (
        <section key={cat} className="card p-5">
          <h3 className="flex items-center gap-2 font-semibold">
            <span aria-hidden>{TIP_CATEGORY_ICON[cat]}</span>
            {TIP_CATEGORY_LABEL[cat]}
          </h3>
          <ul className="mt-3 space-y-3">
            {items.map((t, i) => (
              <li key={`${t.title}-${i}`} className="text-sm leading-relaxed">
                <span className="font-medium text-ink">{t.title}</span>
                <span className="mt-0.5 block text-ink-muted">{t.content}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}