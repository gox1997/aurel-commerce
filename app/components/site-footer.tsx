import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone bg-ivory">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <div>
          <Link
            href="/"
            aria-label="AUREL home"
            className="font-display text-3xl tracking-[0.2em] text-espresso"
          >
            AUREL
          </Link>
          <p className="mt-3 text-[9px] tracking-[0.17em] text-taupe">
            OBJECTS OF BEAUTY / EVERYDAY RITUALS
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3">
          <Link
            href="/shop"
            className="text-[10px] tracking-[0.12em] text-muted transition-colors hover:text-espresso"
          >
            THE COLLECTION
          </Link>
          <Link
            href="/#story"
            className="text-[10px] tracking-[0.12em] text-muted transition-colors hover:text-espresso"
          >
            OUR STORY
          </Link>
          <Link
            href="/#top"
            className="text-[10px] tracking-[0.12em] text-muted transition-colors hover:text-espresso"
          >
            BACK TO TOP
          </Link>
        </nav>

        <p className="text-[9px] tracking-[0.1em] text-taupe">© AUREL</p>
      </div>
    </footer>
  );
}
