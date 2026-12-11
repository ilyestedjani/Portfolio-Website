export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto grid max-w-6xl gap-8 border-t border-fg/10 px-6 py-20 lg:grid-cols-[1fr_2.4fr] lg:py-28">
      <h2 id={`${id}-title`} className="text-3xl font-semibold lg:sticky lg:top-28 lg:self-start">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
