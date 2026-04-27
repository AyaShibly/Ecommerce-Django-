"use client";

import { useState } from "react";
import { Button, Input, Textarea } from "@/components/ui";
import { contactService } from "@/services/contact.service";

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [loading, setLoading] = useState(false);

  async function submit(formData: FormData) {
    setLoading(true);
    setMessage("");
    setStatus("idle");
    try {
      await contactService.submit({
        name: String(formData.get("name")),
        email: String(formData.get("email")),
        subject: String(formData.get("subject")),
        message: String(formData.get("message")),
        website: String(formData.get("website") ?? ""),
      });
      setMessage("Thank you. Your message was sent.");
      setStatus("success");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Could not send message.");
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form action={submit} className="grid gap-4 border border-[#dfe5d8] bg-white/85 p-5 shadow-sm sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="name" label="Name" required className="rounded-none bg-[#fbfbf7]" />
        <Input name="email" label="Email" type="email" required className="rounded-none bg-[#fbfbf7]" />
      </div>
      <Input name="subject" label="Subject" required className="rounded-none bg-[#fbfbf7]" />
      <input name="website" className="hidden" tabIndex={-1} autoComplete="off" />
      <Textarea name="message" label="Message" required className="min-h-40 rounded-none bg-[#fbfbf7]" />
      {message ? (
        <p className={`border px-4 py-3 text-sm ${
          status === "error"
            ? "border-red-100 bg-red-50 text-red-700"
            : "border-[#dfe5d8] bg-[#f5f7f2] text-[#596754]"
        }`}>
          {message}
        </p>
      ) : null}
      <Button type="submit" disabled={loading} className="h-12 rounded-none px-8 uppercase tracking-[0.18em] hover:bg-[#2d352b]">
        {loading ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
