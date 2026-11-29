import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Attraction } from '@/types/attraction';
import { getRelated } from '@/lib/attractions';
import { TYPE_LABEL } from '@/lib/constants';

export function RelatedAttractions({ a }: { a: Attraction }) {
  const related = getRelated(a);
  if (!related.length) return null;

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {related.map((r) => {
        const meta = a.related.find((x) => x.slug === r.slug);
        return (
          <li key={r.slug}>
            <Link href={`/attractions/${r.slug}/`} className="card card-hover flex items-center gap-4 p-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{r.name}</span>
                  <span className="tag bg-canvas-deep text-ink-muted">{TYPE_LABEL[r.type]}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-ink-muted">{meta?.reason}</p>
              </div>
              <ArrowRight size={18} className="shrink-0 text-ink-faint" aria-hidden />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}