import { ContactForm } from "@/components/contact";

export default function ContactPage() {
  return (
    <div className="bg-[#fbfbf7]">
      <div className="section-shell grid max-w-6xl gap-10 py-10 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
      <aside className="border border-[#dfe5d8] bg-[#f5f7f2] p-7 sm:p-9">
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#8b8173]">Contact</p>
        <h1 className="mt-3 text-5xl font-light leading-[0.98] tracking-[-0.04em] text-[#6b6257] sm:text-6xl">
          We are here to help
        </h1>
        <p className="mt-6 text-base leading-8 text-[#71695f]">
          Send us a note about products, routines, checkout, or an order. We will help you find the clearest next step.
        </p>

        <div className="mt-10 grid gap-4">
          <div className="border-t border-[#dfe5d8] pt-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">Email</p>
            <a href="mailto:Neaskingroup@gmail.com" className="mt-2 inline-block text-sm font-semibold text-[#2d352b] transition hover:text-[#6f7f68]">
              Neaskingroup@gmail.com
            </a>
          </div>
          <div className="border-t border-[#dfe5d8] pt-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">Support</p>
            <p className="mt-2 text-sm leading-6 text-[#687263]">Product advice, skincare quiz questions, cart, checkout, and order help.</p>
          </div>
          <div className="border-t border-[#dfe5d8] pt-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">Response time</p>
            <p className="mt-2 text-sm leading-6 text-[#687263]">Usually within one business day.</p>
          </div>
        </div>
      </aside>

      <div>
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.2em] text-[#8a9383]">Message us</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#2d352b]">Tell us what you need</h2>
        </div>
        <ContactForm />
      </div>
      </div>
    </div>
  );
}
