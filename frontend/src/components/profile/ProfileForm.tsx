"use client";

import { useState } from "react";
import { Button, Input } from "@/components/ui";
import { authService } from "@/services/auth.service";
import type { UserProfile } from "@/types";

export function ProfileForm({ profile, onSaved }: { profile: UserProfile; onSaved: () => void }) {
  const [message, setMessage] = useState("");

  async function submit(formData: FormData) {
    setMessage("");
    try {
      await authService.updateProfile({
        email: String(formData.get("email")),
        first_name: String(formData.get("first_name")),
        last_name: String(formData.get("last_name")),
      });
      setMessage("Profile updated.");
      onSaved();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update profile.");
    }
  }

  return (
    <form action={submit} className="premium-card grid gap-4 rounded-3xl p-6">
      <h2 className="text-xl font-semibold text-[#2d352b]">Profile</h2>
      <Input label="Username" value={profile.username} disabled />
      <Input name="email" label="Email" type="email" defaultValue={profile.email} />
      <Input name="first_name" label="First name" defaultValue={profile.first_name} />
      <Input name="last_name" label="Last name" defaultValue={profile.last_name} />
      {message ? <p className="text-sm text-[#596754]">{message}</p> : null}
      <Button type="submit">Save profile</Button>
    </form>
  );
}
