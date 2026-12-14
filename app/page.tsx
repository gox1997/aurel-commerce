import Image from "next/image";
import { SiteHeader } from "./components/site-header";

const featuredPieces = [
  {
    number: "01",
    name: "The Solis Pendant",
    category: "Necklaces",
    description: "A quiet focal point, designed to be worn close.",
    image: "/art/solis-pendant.svg",
    alt: "Illustration of a sculptural gold pendant on a warm ivory background",
  },
  {
    number: "02",
    name: "The Forma Hoops",
    category: "Earrings",
    description: "Softly sculpted shapes with a considered presence.",
    image: "/art/forma-hoops.svg",
    alt: "Illustration of a pair of sculptural gold hoop earrings with pearl details",
  },
  {
    number: "03",
    name: "The Contour Ring",
    category: "Rings",
    description: "An expressive silhouette in its simplest form.",
    image: "/art/contour-ring.svg",
    alt: "Illustration of a sculptural gold ring with an oval champagne stone",
  },
  {
    number: "04",
    name: "The Line Bracelet",
    category: "Bracelets",
    description: "A delicate detail for the everyday.",
    image: "/art/line-bracelet.svg",
    alt: "Illustration of a fine gold bracelet with a small central charm",
  },
];

const values = [
  {
    number: "01",
    title: "Considered design",
    description: "A balance of form, proportion and detail that feels effortless.",
  },
  {
    number: "02",
    title: "Personal by nature",
    description: "Pieces chosen to become part of your own everyday rituals.",
  },
  {
    number: "03",
    title: "Made to be kept",
    description: "A point of view rooted in lasting style rather than passing noise.",
  },
];

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-50 bg-ivory px-4 py-3 text-sm text-espresso focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main-content">
        <section
          id="top"
          aria-labelledby="hero-heading"
          className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16 lg:px-12 lg:pt-16 lg:pb-28"
        >
          <div className="relative z-10 max-w-[570px] py-5 lg:py-12">
            <p className="text-[10px] font-medium tracking-[0.24em] text-taupe sm:text-[11px]">
              A STUDY IN EVERYDAY ELEGANCE
            </p>

            <h1
              id="hero-heading"
              className="mt-7 max-w-[560px] font-display text-[clamp(3.55rem,7vw,6.6rem)] leading-[0.91] font-normal tracking-[-0.045em] text-espresso"
            >
              Jewellery,
              <span className="block text-champagne italic">considered.</span>
            </h1>

            <p className="mt-7 max-w-[390px] text-sm leading-7 text-muted sm:text-[15px] sm:leading-8">
              An expression of quiet individuality. Discover a considered edit of
              sculptural forms and everyday essentials.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#collection"
                className="inline-flex min-h-12 items-center justify-center bg-espresso px-7 text-[10px] font-medium tracking-[0.17em] text-ivory transition-colors duration-200 hover:bg-hover focus-visible:outline-offset-4"
              >
                EXPLORE THE COLLECTION
              </a>
              <a
                href="#story"
                className="inline-flex min-h-12 items-center gap-2 text-[10px] tracking-[0.14em] text-espresso transition-colors hover:text-champagne"
              >
                OUR POINT OF VIEW
                <span aria-hidden="true" className="text-base leading-none">
                  ↗
                </span>
              </a>
            </div>

            <div className="mt-16 hidden items-center gap-4 border-t border-stone pt-5 sm:flex lg:mt-24">
              <span className="h-px w-9 bg-champagne" />
              <p className="text-[9px] tracking-[0.18em] text-taupe">
                AUREL / OBJECTS OF BEAUTY
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[740px]">
            <div className="relative aspect-[4/4.55] overflow-hidden bg-sand">
              <Image
                src="/art/hero-still-life.svg"
                alt="AUREL editorial illustration of a fine gold necklace and pendant arranged against sculptural ivory forms"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute bottom-5 left-5 border border-ivory/60 px-3 py-2 text-[8px] tracking-[0.2em] text-espresso sm:bottom-7 sm:left-7">
                THE FIRST EDIT / 001
              </div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-3 -z-10 h-2/3 w-2/3 border border-champagne/60 sm:-right-5 sm:-bottom-5"
            />
            <p className="mt-4 text-right text-[9px] tracking-[0.16em] text-taupe">
              FORM, LIGHT &amp; PERSONAL EXPRESSION
            </p>
          </div>
        </section>

        <section
          id="collection"
          aria-labelledby="collection-heading"
          className="border-y border-stone/80 bg-surface"
        >
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-taupe">
                  A CURATED PREVIEW
                </p>
                <h2
                  id="collection-heading"
                  className="mt-4 font-display text-4xl leading-none font-normal tracking-tight text-espresso sm:text-5xl lg:text-6xl"
                >
                  Pieces to keep close.
                </h2>
              </div>
              <p className="max-w-[310px] text-sm leading-7 text-muted">
                A first look at the forms and details that define the AUREL point of view.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-6">
              {featuredPieces.map((piece) => (
                <article key={piece.number} className="min-w-0">
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                    <Image
                      src={piece.image}
                      alt={piece.alt}
                      fill
                      sizes="(max-width: 639px) 46vw, (max-width: 1023px) 44vw, 22vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 text-[9px] tracking-[0.15em] text-taupe sm:top-4 sm:left-4">
                      {piece.number}
                    </span>
                  </div>
                  <div className="pt-4">
                    <p className="text-[9px] tracking-[0.16em] text-taupe">
                      {piece.category.toUpperCase()}
                    </p>
                    <h3 className="mt-2 font-display text-[21px] leading-tight text-espresso sm:text-[25px]">
                      {piece.name}
                    </h3>
                    <p className="mt-2 max-w-[230px] text-[11px] leading-5 text-muted sm:text-xs">
                      {piece.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-10 border-t border-stone/70 pt-4 text-[9px] tracking-[0.12em] text-taupe">
              COLLECTION PREVIEW / PRODUCT CONCEPT ARTWORK
            </p>
          </div>
        </section>

        <section
          id="story"
          aria-labelledby="story-heading"
          className="relative overflow-hidden bg-espresso text-ivory"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -right-32 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-champagne/20 sm:-right-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -right-12 h-[360px] w-[360px] -translate-y-1/2 rounded-full border border-champagne/20 sm:right-0"
          />
          <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-24 lg:px-12 lg:py-32">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-champagne">
                THE AUREL POINT OF VIEW
              </p>
              <h2
                id="story-heading"
                className="mt-6 max-w-[520px] font-display text-5xl leading-[0.98] font-normal tracking-tight sm:text-6xl lg:text-7xl"
              >
                Less, but
                <span className="block text-champagne italic">more meaningful.</span>
              </h2>
            </div>

            <div className="max-w-[500px] lg:pb-2">
              <p className="text-sm leading-8 text-ivory/75 sm:text-base sm:leading-9">
                AUREL begins with a simple idea: the pieces we return to should feel
                entirely our own. We are drawn to considered proportions, sculptural
                details and the quiet confidence of an object that needs no occasion.
              </p>
              <p className="mt-7 text-[9px] tracking-[0.2em] text-champagne">
                A PERSONAL APPROACH TO EVERYDAY ELEGANCE
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="values-heading"
          className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="mx-auto max-w-[720px] text-center">
            <p className="text-[10px] tracking-[0.22em] text-taupe">
              THE DETAILS THAT MATTER
            </p>
            <h2
              id="values-heading"
              className="mt-4 font-display text-4xl leading-tight font-normal text-espresso sm:text-5xl"
            >
              A quieter kind of statement.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 border-t border-stone pt-8 sm:grid-cols-3 sm:gap-7 lg:mt-20">
            {values.map((value) => (
              <article key={value.number} className="max-w-sm">
                <p className="text-[9px] tracking-[0.18em] text-champagne">
                  {value.number}
                </p>
                <h3 className="mt-5 font-display text-2xl text-espresso sm:text-[27px]">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">{value.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-stone bg-ivory">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
          <div>
            <a
              href="#top"
              aria-label="AUREL, back to top"
              className="font-display text-3xl tracking-[0.2em] text-espresso"
            >
              AUREL
            </a>
            <p className="mt-3 text-[9px] tracking-[0.17em] text-taupe">
              OBJECTS OF BEAUTY / EVERYDAY RITUALS
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3">
            <a
              href="#collection"
              className="text-[10px] tracking-[0.12em] text-muted transition-colors hover:text-espresso"
            >
              THE COLLECTION
            </a>
            <a
              href="#story"
              className="text-[10px] tracking-[0.12em] text-muted transition-colors hover:text-espresso"
            >
              OUR STORY
            </a>
            <a
              href="#top"
              className="text-[10px] tracking-[0.12em] text-muted transition-colors hover:text-espresso"
            >
              BACK TO TOP
            </a>
          </nav>

          <p className="text-[9px] tracking-[0.1em] text-taupe">© AUREL</p>
        </div>
      </footer>
    </>
  );
}
