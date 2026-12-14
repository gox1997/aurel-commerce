import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/app/components/product-card";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { getProductBySlug, products } from "@/lib/catalog.mjs";

type ProductPageProps = PageProps<"/products/[slug]">;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Piece not found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter((item) => item.slug !== product.slug);

  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <section
          aria-labelledby="product-heading"
          className="mx-auto max-w-[1440px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20 lg:px-12 lg:pt-16 lg:pb-24"
        >
          <nav
            aria-label="Breadcrumb"
            className="text-[10px] tracking-[0.12em] text-taupe"
          >
            <ol className="flex flex-wrap items-center gap-3">
              <li>
                <Link href="/" className="transition-colors hover:text-espresso">
                  HOME
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/shop" className="transition-colors hover:text-espresso">
                  THE COLLECTION
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-espresso">
                {product.name.toUpperCase()}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
            <div className="relative aspect-[4/4.7] overflow-hidden bg-sand">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 52vw"
                className="object-cover"
              />
              <span className="absolute top-4 left-4 border border-ivory/70 bg-ivory/75 px-3 py-2 text-[9px] tracking-[0.16em] text-espresso backdrop-blur-sm">
                DESIGN STUDY / {product.number}
              </span>
            </div>

            <div className="lg:pt-8">
              <p className="text-[10px] tracking-[0.2em] text-taupe">
                {product.category.toUpperCase()} / AUREL DESIGN STUDY
              </p>
              <h1
                id="product-heading"
                className="mt-5 font-display text-5xl leading-[0.98] font-normal tracking-tight text-espresso sm:text-6xl"
              >
                {product.name}
              </h1>
              <p className="mt-6 max-w-[480px] text-base leading-8 text-muted">
                {product.description}
              </p>

              <div className="mt-9 border-y border-stone py-7">
                <p className="text-[10px] tracking-[0.18em] text-champagne">
                  THE DESIGN NOTE
                </p>
                <p className="mt-4 max-w-[500px] text-sm leading-8 text-espresso">
                  {product.story}
                </p>
                <ul className="mt-6 space-y-3">
                  {product.designNotes.map((note) => (
                    <li key={note} className="flex items-start gap-3 text-sm text-muted">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-px w-4 shrink-0 bg-champagne"
                      />
                      {note}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border border-stone bg-surface p-5 sm:p-6">
                <p className="text-[10px] font-medium tracking-[0.18em] text-espresso">
                  CONCEPT PIECE — NOT FOR SALE
                </p>
                <p className="mt-3 text-xs leading-6 text-muted">
                  This page presents a visual design study, not a finished product.
                  Materials, dimensions, care instructions, pricing and availability have
                  not been established.
                </p>
              </div>

              <Link
                href="/shop"
                className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-champagne pb-2 text-[10px] tracking-[0.16em] text-espresso transition-colors hover:border-espresso"
              >
                BACK TO THE COLLECTION
                <span aria-hidden="true" className="text-sm text-champagne">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-stone/80 bg-surface">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mb-10 flex items-end justify-between gap-6">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-taupe">
                  CONTINUE EXPLORING
                </p>
                <h2 className="mt-4 font-display text-3xl text-espresso sm:text-4xl">
                  Other design studies.
                </h2>
              </div>
              <Link
                href="/shop"
                className="hidden text-[10px] tracking-[0.14em] text-espresso transition-colors hover:text-champagne sm:inline"
              >
                VIEW ALL PIECES ↗
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-6">
              {relatedProducts.slice(0, 3).map((relatedProduct) => (
                <ProductCard key={relatedProduct.slug} product={relatedProduct} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
