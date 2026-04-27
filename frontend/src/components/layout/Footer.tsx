import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/constants";
import { routes } from "@/lib/routes";

const footerLinks = [
  { href: routes.shop, label: "Shop" },
  { href: routes.quiz, label: "Skin quiz" },
  { href: routes.contact, label: "Contact" },
  { href: routes.orders, label: "Orders" },
];

const supportLinks = [
  { href: routes.cart, label: "Cart" },
  { href: routes.checkout, label: "Checkout" },
  { href: routes.profile, label: "Profile" },
  { href: routes.addresses, label: "Addresses" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#dfe5d8] bg-[#f5f7f2]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 text-sm text-[#687263] sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
        <div className="relative w-full max-w-[280px] justify-self-center lg:justify-self-start">
          <div className="absolute -bottom-3 -right-3 h-full w-full bg-[#dfe7d9]" />
          <div className="relative aspect-[4/5] overflow-hidden bg-[#dfe7d9] shadow-[var(--shadow-card)]">
            <Image
              src="/assets/footer-skincare-portrait.jpg"
              alt="Skincare portrait with green leaf"
              fill
              sizes="(min-width: 1024px) 280px, 80vw"
              className="object-cover transition duration-500 hover:scale-[1.03]"
            />
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
          <div className="text-center lg:text-left">
            <p className="text-xs uppercase tracking-[0.3em] text-[#8a9383]">Néa skincare</p>
            <h2 className="mx-auto mt-3 max-w-lg text-4xl font-light leading-[1.05] tracking-[-0.04em] text-[#6b6257] sm:text-5xl lg:mx-0">
              Skincare matched to your skin, not a trend.
            </h2>
            <p className="mx-auto mt-5 max-w-md leading-7 lg:mx-0">
              Gentle products, simple routines, and a guided quiz built to make skincare feel clearer.
            </p>

            <div className="mx-auto mt-8 max-w-md border-t border-[#dfe5d8] pt-5 lg:mx-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a9383]">Contact us</p>
              <a
                href="mailto:Neaskingroup@gmail.com"
                className="mt-3 inline-block text-base font-medium text-[#2d352b] transition hover:text-[#6f7f68]"
              >
                Neaskingroup@gmail.com
              </a>
            </div>
          </div>

          <nav>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a9383]">Explore</p>
            <div className="mt-4 grid gap-3">
              {footerLinks.map((link) => (
                <Link key={link.href} href={link.href} className="w-fit transition hover:text-[#6f7f68]">
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <nav>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a9383]">Account</p>
            <div className="mt-4 grid gap-3">
              {supportLinks.map((link) => (
                <Link key={link.href} href={link.href} className="w-fit transition hover:text-[#6f7f68]">
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>

      <div className="border-t border-[#dfe5d8]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs uppercase tracking-[0.18em] text-[#8a9383] sm:px-6 lg:px-8">
          <p>{brand.name} / Natural skin care made simple</p>
          <p>Clean / Personal / Simple</p>
        </div>
      </div>
    </footer>
  );
}
