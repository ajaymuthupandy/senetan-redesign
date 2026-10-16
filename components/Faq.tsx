type Props = { items: { q: string; a: string }[] };

/** Accordion of questions using native details/summary, so it works without JavaScript. */
export default function Faq({ items }: Props) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {items.map((f) => (
        <details key={f.q} className="group rounded-2xl border border-sand bg-ivory px-6 py-5 open:bg-cream">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl leading-snug md:text-[1.4rem] [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              aria-hidden
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest/25 text-lg transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 leading-relaxed text-forest/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
