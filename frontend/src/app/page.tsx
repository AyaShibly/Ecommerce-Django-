import Image from "next/image";
import { Button } from "@/components/ui";
import { ProductGrid } from "@/components/products";
import { brand } from "@/lib/constants";
import { routes } from "@/lib/routes";
import { productsService } from "@/services/products.service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await productsService.list({ page: 1 });

  return (
    <div className="overflow-hidden">
      <section className="relative bg-[#f5f7f2]">
        <div className="section-shell relative grid min-h-[calc(100svh-5rem)] items-center gap-10 py-12 lg:grid-cols-[0.92fr_1.08fr] lg:py-0">
          <div className="relative z-10 max-w-2xl py-8 lg:py-20" style={{ animation: "float-in 420ms ease-out both" }}>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.32em] text-[#8b8173]">Personalized skin rituals</p>
            <h1 className="max-w-3xl text-6xl font-light leading-[0.96] tracking-[-0.04em] text-[#6b6257] sm:text-7xl lg:text-[6.9rem]">
              Skincare that listens to your skin.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#71695f] sm:text-lg">
              Browse gentle formulas, discover skin-matched routines, and let the quiz guide you to products that fit your needs.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href={routes.shop} className="h-12 rounded-none px-8 uppercase tracking-[0.18em] hover:bg-[#2d352b]">
                Shop products
              </Button>
              <Button
                href={routes.quiz}
                variant="secondary"
                className="h-12 rounded-none border-[#6f7f68] bg-transparent px-8 uppercase tracking-[0.18em] text-[#2d352b] shadow-none hover:border-[#2d352b] hover:bg-[#2d352b] hover:text-[#fdfdf9] active:border-[#2d352b] active:bg-[#2d352b] active:text-[#fdfdf9]"
              >
                Take the skin quiz
              </Button>
            </div>
          </div>

          <div className="relative min-h-[28rem] self-stretch overflow-hidden rounded-t-[2.25rem] lg:-mr-8 lg:min-h-[calc(100svh-5rem)] lg:rounded-l-[3rem] lg:rounded-r-none lg:rounded-t-none" style={{ animation: "float-in 520ms 90ms ease-out both" }}>
            <Image src={brand.heroImage} alt="Glowing skincare application" fill className="object-cover object-center" priority />
            <div className="absolute inset-0 bg-[#f5f7f2]/10" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 border-t border-white/45 pt-4 text-xs uppercase tracking-[0.22em] text-white/85">
              <span>Nea skincare</span>
              <span>Routine care</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 border-y border-[#dfe5d8] bg-[#fbfbf7] sm:mt-12">
        <div className="section-shell flex min-h-24 items-center py-8 text-xs uppercase tracking-[0.24em] text-[#8a9383] sm:min-h-28">
          <span className="flex-1">Clean</span>
          <span className="flex-1 text-center">Personal</span>
          <span className="flex-1 text-right">Simple</span>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#eef2e8] p-8 shadow-[var(--shadow-soft)]">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/50 blur-2xl" />
            <Image src={brand.logoSquare} alt="Nea logo" width={120} height={120} className="relative rounded-full shadow-sm" />
            <p className="relative mt-8 text-sm font-semibold uppercase tracking-[0.22em] text-[#8a9383]">About us</p>
            <h2 className="relative mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#2d352b] sm:text-4xl">
              Clean skincare, thoughtfully matched.
            </h2>
          </div>
          <div className="premium-card rounded-[2rem] p-7 sm:p-8">
            <p className="text-lg leading-8 text-[#596754]">
              Nea is built around simple, gentle routines that feel easy to understand and beautiful to use.
              We combine curated skincare products with a rule-based skin quiz so every customer can move from
              browsing to a routine with more confidence.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["Clean", "Focused formulas and clear product guidance."],
                ["Personal", "Recommendations based on skin type and concern."],
                ["Simple", "Routines that make daily care feel effortless."],
            ].map(([title, text]) => (
                <div key={title} className="border border-[#dfe5d8] bg-[#f5f7f2] p-4">
                  <h3 className="font-semibold text-[#2d352b]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#687263]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f7f2]">
        <div className="section-shell py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#8a9383]">Our services</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#2d352b] sm:text-4xl">
              Everything you need for a smoother skincare journey.
            </h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Skin quiz recommendations",
                text: "Answer a few questions and receive product recommendations with a suggested routine.",
                href: routes.quiz,
                label: "Take quiz",
              },
              {
                title: "Curated skincare shop",
                text: "Browse products by category, concern, skin type, availability, and price.",
                href: routes.shop,
                label: "Shop now",
              },
              {
                title: "Easy checkout and orders",
                text: "Save addresses, manage your cart, checkout securely, and track your order history.",
                href: routes.cart,
                label: "View cart",
              },
            ].map((service) => (
              <article key={service.title} className="border border-[#dfe5d8] bg-white/80 p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#b9c4b2] hover:shadow-[var(--shadow-card)]">
                <div className="mb-6 h-px w-16 bg-[#6f7f68]" />
                <h3 className="text-xl font-semibold text-[#2d352b]">{service.title}</h3>
                <p className="mt-3 min-h-20 text-sm leading-7 text-[#687263]">{service.text}</p>
                <Button
                  href={service.href}
                  variant="secondary"
                  className="mt-5 h-11 rounded-none border-[#6f7f68] bg-transparent px-6 uppercase tracking-[0.16em] text-[#2d352b] shadow-none hover:border-[#2d352b] hover:bg-[#2d352b] hover:text-[#fdfdf9] active:border-[#2d352b] active:bg-[#2d352b] active:text-[#fdfdf9]"
                >
                  {service.label}
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-20">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#8a9383]">Curated care</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#2d352b] sm:text-4xl">Featured products</h2>
          </div>
          <Button
            href={routes.shop}
            variant="secondary"
            className="h-11 rounded-none border-[#6f7f68] bg-transparent px-6 uppercase tracking-[0.16em] text-[#2d352b] shadow-none hover:border-[#2d352b] hover:bg-[#2d352b] hover:text-[#fdfdf9] active:border-[#2d352b] active:bg-[#2d352b] active:text-[#fdfdf9]"
          >
            View all
          </Button>
        </div>
        <ProductGrid products={products.results.slice(0, 4)} />
      </section>
    </div>
  );
}
