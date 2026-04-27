import Image from "next/image";
import { Button } from "@/components/ui";
import { formatMoney } from "@/lib/utils";
import { routes } from "@/lib/routes";
import { mediaUrl } from "@/lib/media";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const image = mediaUrl(product.image);

  return (
    <article className="group flex h-full min-h-[360px] flex-col overflow-hidden border border-[#dfe5d8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#b9c4b2] hover:shadow-[0_16px_36px_rgba(61,71,57,0.09)]">
      <div className="relative aspect-[5/4] overflow-hidden bg-[#eef2e8]">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            unoptimized
            className="object-cover object-center transition duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-5 text-center text-xs text-[#8a9383]">
            Product image coming soon
          </div>
        )}
        <div className="absolute left-3 top-3 bg-white/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#596754] shadow-sm backdrop-blur">
          {product.stock > 0 ? "In stock" : "Out of stock"}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#8a9383]">{product.category?.name}</p>
          <h3 className="mt-1.5 line-clamp-2 min-h-11 text-base font-semibold leading-[1.35] text-[#2d352b]">
            {product.name}
          </h3>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 text-sm">
          <span className="text-base font-semibold text-[#6f7f68]">{formatMoney(product.price)}</span>
          <span className="truncate text-xs text-[#687263]">{product.review_count ? `${product.review_count} reviews` : "New"}</span>
        </div>
        <Button
          href={routes.product(product.slug)}
          variant="secondary"
          className="h-10 w-full rounded-none border-[#6f7f68] bg-transparent px-4 text-xs uppercase tracking-[0.14em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
        >
          View product
        </Button>
      </div>
    </article>
  );
}
