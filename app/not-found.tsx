import Link from "next/link";
import BookButton, { buttonClass } from "@/components/BookButton";
import PageHero from "@/components/PageHero";
import { altOf } from "@/lib/data";

export default function NotFound() {
  return (
    <PageHero
      src="/images/villa-pool-3.jpg"
      alt={altOf("villa-pool-3")}
      title="This path leads into the jungle"
      intro="We couldn't find that page. It may have moved, or the link may be mistyped. These will get you back on track."
    >
      <div className="flex flex-wrap gap-3">
        <Link href="/" className={buttonClass("solid")}>
          Back to home
        </Link>
        <Link href="/room" className={buttonClass("dark")}>
          See the rooms
        </Link>
        <BookButton variant="dark" />
      </div>
    </PageHero>
  );
}
