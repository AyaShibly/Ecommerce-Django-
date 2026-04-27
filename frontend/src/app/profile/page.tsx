"use client";

import { Button, Spinner } from "@/components/ui";
import { useAuth } from "@/hooks";
import { routes } from "@/lib/routes";

export default function ProfilePage() {
  const { user, loading } = useAuth();

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;
  if (!user) {
    return <div className="mx-auto max-w-3xl px-4 py-14"><Button href={routes.login}>Login to view profile</Button></div>;
  }

  const displayName = [user.first_name, user.last_name].filter(Boolean).join(" ") || user.username;

  return (
    <div className="bg-[#fbfbf7]">
      <div className="section-shell grid max-w-5xl gap-6 py-10 sm:py-14">
        <section className="grid gap-8 border border-[#dfe5d8] bg-[#f5f7f2] p-7 shadow-sm sm:p-9 lg:grid-cols-[1fr_280px] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#8b8173]">Profile</p>
            <h1 className="mt-3 text-5xl font-light leading-[0.98] tracking-[-0.04em] text-[#6b6257] sm:text-6xl">
              Hello, {displayName}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#71695f]">
              Manage your skincare journey, review orders, and revisit your quiz recommendations.
            </p>
          </div>

          <div className="border-t border-[#dfe5d8] pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">Account</p>
            <p className="mt-3 text-sm text-[#687263]">
              Username: <span className="font-semibold text-[#2d352b]">{user.username}</span>
            </p>
            {user.email ? (
              <p className="mt-2 text-sm text-[#687263]">
                Email: <span className="font-semibold text-[#2d352b]">{user.email}</span>
              </p>
            ) : null}
          </div>
        </section>

        <div className={`grid gap-4 ${user.is_staff ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {[
            {
              title: "Track your order",
              text: "Check recent orders and follow your order status.",
              href: routes.orders,
              label: "Track order",
            },
            {
              title: "Quiz results",
              text: "Return to your saved skincare recommendations.",
              href: routes.quizResults,
              label: "View results",
            },
            ...(user.is_staff
              ? [{
                  title: "Admin dashboard",
                  text: "Manage products, orders, users, messages, and quiz records from your custom admin workspace.",
                  href: routes.admin,
                  label: "Open admin",
                }]
              : []),
          ].map((item) => (
            <article key={item.title} className="border border-[#dfe5d8] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#b9c4b2] hover:shadow-[var(--shadow-card)]">
              <div className="mb-5 h-px w-14 bg-[#6f7f68]" />
              <h2 className="text-xl font-semibold text-[#2d352b]">{item.title}</h2>
              <p className="mt-3 min-h-16 text-sm leading-6 text-[#687263]">{item.text}</p>
              <Button
                href={item.href}
                variant="secondary"
                className="mt-5 h-11 w-full rounded-none border-[#6f7f68] bg-transparent text-xs uppercase tracking-[0.16em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
              >
                {item.label}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
