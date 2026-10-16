import type { ReactNode } from "react";

type Tone = "cream" | "ivory" | "forest" | "sand" | "deep";

type Props = {
  title?: string;
  intro?: ReactNode;
  action?: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  children?: ReactNode;
};

const tones: Record<Tone, string> = {
  cream: "bg-cream text-forest",
  ivory: "bg-ivory text-forest",
  sand: "bg-sand/60 text-forest",
  forest: "bg-forest text-cream",
  deep: "bg-forest-deep text-cream",
};

/** A full-width band with a contained heading row (title and intro left, action right) above its content. */
export default function Section({ title, intro, action, tone = "cream", id, className = "", children }: Props) {
  const dark = tone === "forest" || tone === "deep";
  return (
    <section id={id} className={`section-y ${tones[tone]} ${className}`}>
      <div className="wrap">
        {title && (
          <div className="reveal mb-5 flex flex-col items-start gap-4 md:mb-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <div>
              <h2 className="h2 max-w-2xl">{title}</h2>
              {intro && (
                <p className={`mt-2 max-w-2xl text-body ${dark ? "text-cream/80" : "text-forest/75"}`}>
                  {intro}
                </p>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
