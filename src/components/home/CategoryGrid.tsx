import Link from 'next/link';
import { Landmark, Mountain, Trees } from 'lucide-react';
import type { AttractionType } from '@/types/attraction';
import { TYPE_LABEL } from '@/lib/constants';

const CATEGORIES: { type: AttractionType; icon: typeof Landmark; desc: string }[] = [
  { type: 'historical', icon: Landmark, desc: '千年不朽的石砖与宫殿' },
  { type: 'natural', icon: Trees, desc: '喀斯特、钙化与雪山彩林' },
  { type: 'mountain', icon: Mountain, desc: '五岳名山，云海日出' },
];

export function CategoryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {CATEGORIES.map(({ type, icon: Icon, desc }) => (
        <Link
          key={type}
          href={`/attractions/?type=${type}`}
          className="card card-hover flex items-start gap-4 p-5"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon size={22} />
          </span>
          <span>
            <span className="block font-semibold">{TYPE_LABEL[type]}</span>
            <span className="mt-1 block text-sm text-ink-muted">{desc}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}