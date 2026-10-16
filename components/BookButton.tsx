import { BOOK_URL } from "@/lib/data";

export type ButtonVariant = "solid" | "light" | "dark";

/** Pill button styles shared by links and buttons across the site. */
export function buttonClass(variant: ButtonVariant = "solid", className = "") {
  const base =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-base font-semibold transition-colors duration-300";
  const styles = {
    solid: "bg-terracotta text-cream hover:bg-terracotta-dark",
    light: "border border-cream/60 text-cream hover:bg-cream hover:text-forest",
    dark: "border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-cream",
  }[variant];
  return `${base} ${styles} ${className}`;
}

type Props = {
  href?: string;
  label?: string;
  variant?: ButtonVariant;
  className?: string;
};

export default function BookButton({ href = BOOK_URL, label = "Book now", variant = "solid", className = "" }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)}>
      {label}
      <span className="sr-only"> (opens the booking site in a new tab)</span>
    </a>
  );
}
