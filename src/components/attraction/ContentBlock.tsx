export function ContentBlock({
  title,
  desc,
  children,
  className,
}: {
  title: string;
  desc?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      {desc ? <p className="mt-1 text-sm text-ink-muted">{desc}</p> : null}
      <div className="mt-5">{children}</div>
    </section>
  );
}