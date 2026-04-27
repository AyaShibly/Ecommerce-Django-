"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@/components/ui";
import { useAuth } from "@/hooks";
import { routes } from "@/lib/routes";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(formData: FormData) {
    setLoading(true);
    setError("");
    const password = String(formData.get("password"));
    const passwordConfirm = String(formData.get("password_confirm"));

    if (password !== passwordConfirm) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      await register({
        username: String(formData.get("username")),
        email: String(formData.get("email")),
        password,
        password_confirm: passwordConfirm,
      });
      router.push(routes.profile);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-16 sm:py-20">
      <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#2d352b]">Create your account</h1>
      <p className="mt-3 leading-7 text-[#687263]">Save your routine, manage orders, and checkout faster.</p>
      <form action={submit} className="premium-card mt-8 grid gap-4 rounded-3xl p-6">
        <Input name="username" label="Username" required />
        <Input name="email" label="Email" type="email" required />
        <Input name="password" label="Password" type="password" required />
        <Input name="password_confirm" label="Confirm password" type="password" required />
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <Button type="submit" disabled={loading}>{loading ? "Creating..." : "Register"}</Button>
        <Button href={routes.login} variant="ghost">Already have an account?</Button>
      </form>
    </section>
  );
}
