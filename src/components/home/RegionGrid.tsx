import Link from 'next/link';
import { groupByProvince } from '@/lib/attractions';

export function RegionGrid() {
  const groups = groupByProvince();
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((g) => (
        <div key={g.province} className="card p-5">
          <h3 className="font-semibold">{g.province}</h3>
          <p className="mt-1 text-xs text-ink-faint">{g.items.length} 个景点</p>
          <ul className="mt-3 space-y-2 text-sm">
            {g.items.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/attractions/${a.slug}/`}
                  className="text-ink-muted hover:text-primary"
                >
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}