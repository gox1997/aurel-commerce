import Image from "next/image";
import Link from "next/link";
import type { products } from "@/lib/catalog.mjs";

type Product = (typeof products)[number];

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group min-w-0">
      <Link
        href={`/products/${product.slug}`}
        className="block focus-visible:outline-offset-4"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 639px) 46vw, (max-width: 1023px) 44vw, 22vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          />
          <span className="absolute top-3 left-3 text-[9px] tracking-[0.15em] text-taupe sm:top-4 sm:left-4">
            {product.number}
          </span>
        </div>

        <div className="pt-4">
          <p className="text-[9px] tracking-[0.16em] text-taupe">
            {product.category.toUpperCase()}
          </p>
          <h3 className="mt-2 font-display text-[21px] leading-tight text-espresso transition-colors group-hover:text-champagne sm:text-[25px]">
            {product.name}
          </h3>
          <p className="mt-2 max-w-[230px] text-[11px] leading-5 text-muted sm:text-xs">
            {product.description}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-[9px] tracking-[0.15em] text-espresso">
            EXPLORE PIECE
            <span aria-hidden="true" className="text-sm text-champagne">
              ↗
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
