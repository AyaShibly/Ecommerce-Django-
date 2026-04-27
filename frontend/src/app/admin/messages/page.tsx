"use client";

import { useEffect, useState } from "react";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { Button, Spinner } from "@/components/ui";
import { adminService } from "@/services/admin.service";
import type { AdminContactMessage } from "@/types";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<AdminContactMessage[] | null>(null);
  const [savingId, setSavingId] = useState<number | null>(null);

  useEffect(() => {
    adminService.messages().then((response) => setMessages(response.results));
  }, []);

  async function toggleResolved(message: AdminContactMessage) {
    setSavingId(message.id);
    try {
      const updated = await adminService.updateMessage(message.id, { is_resolved: !message.is_resolved });
      setMessages((current) => current?.map((item) => (item.id === message.id ? updated : item)) ?? null);
    } finally {
      setSavingId(null);
    }
  }

  if (!messages) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  return (
    <AdminPageShell
      eyebrow="Messages"
      title="Contact inbox"
      description="Give staff a calmer way to review incoming questions and mark conversations as handled."
    >
      <div className="grid gap-4">
        {messages.map((message) => (
          <article key={message.id} className="border border-[#dfe5d8] bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#8a9383]">{new Date(message.created_at).toLocaleString()}</p>
                <h2 className="mt-2 text-2xl font-light tracking-[-0.03em] text-[#2d352b]">{message.subject}</h2>
                <p className="mt-2 text-sm text-[#687263]">{message.name} • {message.email}</p>
              </div>
              <span className={`border px-3 py-1 text-xs uppercase tracking-[0.16em] ${message.is_resolved ? "border-[#c7d4c0] bg-[#eef2e8] text-[#596754]" : "border-[#ead9c9] bg-[#fbf3ea] text-[#8b6a4f]"}`}>
                {message.is_resolved ? "Resolved" : "Open"}
              </span>
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#5c6457]">{message.message}</p>
            <Button
              type="button"
              variant="secondary"
              className="mt-5 rounded-none border-[#6f7f68] bg-transparent px-6 uppercase tracking-[0.16em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
              onClick={() => toggleResolved(message)}
              disabled={savingId === message.id}
            >
              {savingId === message.id ? "Saving..." : message.is_resolved ? "Mark open" : "Mark resolved"}
            </Button>
          </article>
        ))}
      </div>
    </AdminPageShell>
  );
}
