import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/app/components/product-card";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { products } from "@/lib/catalog.mjs";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "Explore the AUREL collection studies: a considered edit of sculptural jewellery concepts.",
};

export default function ShopPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <section
          aria-labelledby="collection-heading"
          className="mx-auto max-w-[1440px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20 lg:px-12 lg:pt-16 lg:pb-24"
        >
          <nav
            aria-label="Breadcrumb"
            className="text-[10px] tracking-[0.12em] text-taupe"
          >
            <ol className="flex items-center gap-3">
              <li>
                <Link href="/" className="transition-colors hover:text-espresso">
                  HOME
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-espresso">
                THE COLLECTION
              </li>
            </ol>
          </nav>

          <div className="mt-12 grid gap-6 border-b border-stone pb-10 sm:mt-16 sm:pb-12 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-taupe">
                THE AUREL EDIT / {String(products.length).padStart(2, "0")} DESIGN STUDIES
              </p>
              <h1
                id="collection-heading"
                className="mt-5 max-w-[760px] font-display text-5xl leading-[0.98] font-normal tracking-tight text-espresso sm:text-6xl lg:text-7xl"
              >
                Form, with feeling.
              </h1>
            </div>
            <p className="max-w-[390px] text-sm leading-7 text-muted sm:text-base sm:leading-8">
              A considered collection of visual studies exploring proportion, shape and
              the small details that make an object feel personal.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:mt-14 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4 lg:gap-x-6">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>

        <section className="border-y border-stone/80 bg-surface">
          <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
            <p className="text-[10px] tracking-[0.2em] text-taupe">A NOTE ON THIS EDIT</p>
            <p className="mt-4 max-w-[760px] font-display text-2xl leading-snug text-espresso sm:text-3xl">
              These are concept designs, not finished products or active listings.
            </p>
            <p className="mt-4 max-w-[720px] text-sm leading-7 text-muted">
              The artwork is illustrative. Materials, dimensions, pricing and availability
              have not been established, and no purchase can be made from this prototype.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
