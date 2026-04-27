import { ProductFilters, ProductGrid } from "@/components/products";
import { Button } from "@/components/ui";
import { productsService } from "@/services/products.service";
import { categoriesService } from "@/services/categories.service";
import { ApiRequestError } from "@/services/api";
import type { ProductFilters as ProductFilterParams } from "@/types";

export const dynamic = "force-dynamic";

type ShopPageProps = {
  searchParams: Promise<Record<string, string | undefined>>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const requestedPage = Math.max(Number(params.page ?? "1") || 1, 1);
  const filters: ProductFilterParams = {
    category: params.category,
    available: params.available === "true",
    ordering: params.ordering,
    page: requestedPage,
  };

  async function getProducts() {
    try {
      return await productsService.list(filters);
    } catch (error) {
      if (error instanceof ApiRequestError && error.status === 404) {
        return productsService.list({ ...filters, page: 1 });
      }
      throw error;
    }
  }

  const [products, categories] = await Promise.all([
    getProducts(),
    categoriesService.list(),
  ]);
  const page = products.previous || products.next ? requestedPage : 1;
  const activeCategory = categories.results.find((category) => category.slug === params.category);
  const activeFilters = [
    activeCategory?.name,
    params.available === "true" ? "In stock" : undefined,
    params.ordering === "-price" ? "High to low" : "Low to high",
  ].filter(Boolean);

  function pageHref(nextPage: number) {
    const nextParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value && key !== "page") nextParams.set(key, value);
    });
    nextParams.set("page", String(nextPage));
    return `/shop?${nextParams.toString()}`;
  }

  return (
    <div className="bg-[#fbfbf7]">
      <div className="section-shell py-10 sm:py-14">
      <div className="mb-8 grid gap-6 border-b border-[#dfe5d8] pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#8b8173]">Shop</p>
          <h1 className="mt-3 max-w-4xl text-5xl font-light leading-[0.98] tracking-[-0.04em] text-[#6b6257] sm:text-6xl lg:text-7xl">
            Find your next skin ritual
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#71695f] sm:text-lg">
            Browse curated skincare essentials and refine the catalog by category, availability, and price order.
          </p>
        </div>

        <div className="border border-[#dfe5d8] bg-[#f5f7f2] px-5 py-4 text-sm text-[#687263]">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8a9383]">Showing</p>
          <p className="mt-1 text-2xl font-light text-[#2d352b]">{products.count} products</p>
        </div>
      </div>

      <ProductFilters categories={categories.results} />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#dfe5d8] pb-5">
        <div className="flex flex-wrap gap-2">
          {activeFilters.map((filter) => (
            <span key={filter} className="border border-[#dfe5d8] bg-[#f5f7f2] px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-[#687263]">
              {filter}
            </span>
          ))}
        </div>
        <p className="text-sm text-[#687263]">Page {page}</p>
      </div>

      <div className="mt-7">
        <ProductGrid products={products.results} />
      </div>
      <div className="mt-10 flex items-center justify-between border-t border-[#dfe5d8] pt-6">
        {products.previous ? (
          <Button
            href={pageHref(Math.max(page - 1, 1))}
            variant="secondary"
            className="rounded-none border-[#6f7f68] bg-transparent uppercase tracking-[0.14em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
          >
            Previous
          </Button>
        ) : (
          <Button variant="secondary" disabled className="rounded-none uppercase tracking-[0.14em] shadow-none">
            Previous
          </Button>
        )}
        <p className="text-sm text-[#687263]">{products.count} products</p>
        {products.next ? (
          <Button
            href={pageHref(page + 1)}
            variant="secondary"
            className="rounded-none border-[#6f7f68] bg-transparent uppercase tracking-[0.14em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
          >
            Next
          </Button>
        ) : (
          <Button variant="secondary" disabled className="rounded-none uppercase tracking-[0.14em] shadow-none">
            Next
          </Button>
        )}
      </div>
      </div>
    </div>
  );
}
