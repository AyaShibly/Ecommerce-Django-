"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "@/components/ui";
import { useAuth } from "@/hooks";
import { routes } from "@/lib/routes";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(formData: FormData) {
    setLoading(true);
    setError("");
    try {
      await login({
        username: String(formData.get("username")),
        password: String(formData.get("password")),
      });
      router.push(searchParams.get("next") || routes.profile);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-16 sm:py-20">
      <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#2d352b]">Welcome back</h1>
      <p className="mt-3 leading-7 text-[#687263]">Login to manage your cart, orders, and skin quiz results.</p>
      <form action={submit} className="premium-card mt-8 grid gap-4 rounded-3xl p-6">
        <Input name="username" label="Username" required />
        <Input name="password" label="Password" type="password" required />
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <Button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</Button>
        <Button href={routes.register} variant="ghost">Create account</Button>
      </form>
    </section>
  );
}
