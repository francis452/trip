import type { ReactNode } from 'react';

export function Section({
  id,
  title,
  desc,
  action,
  children,
  className,
}: {
  id?: string;
  title: string;
  desc?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={className}>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="section-title">{title}</h2>
          {desc ? <p className="section-desc">{desc}</p> : null}
        </div>
        {action}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}