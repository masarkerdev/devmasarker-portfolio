"use client";

import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Message } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function Messages({ sb }: { sb: SupabaseClient }) {
  const [rows, setRows] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await sb.from("messages").select("*").order("created_at", { ascending: false });
    setRows((data as Message[]) || []);
    setLoading(false);
  }, [sb]);

  useEffect(() => {
    load();
  }, [load]);

  async function toggleRead(m: Message, read = !m.read) {
    await sb.from("messages").update({ read }).eq("id", m.id);
    setRows((r) => r.map((x) => (x.id === m.id ? { ...x, read } : x)));
  }
  async function remove(m: Message) {
    if (!confirm(`${m.name}-এর মেসেজ মুছে ফেলবেন? এটা আর ফেরত আনা যাবে না।`)) return;
    await sb.from("messages").delete().eq("id", m.id);
    setRows((r) => r.filter((x) => x.id !== m.id));
  }

  if (loading) return <p className="text-muted">লোড হচ্ছে…</p>;
  if (!rows.length) return <p className="text-muted">এখনো কোনো মেসেজ আসেনি।</p>;

  return (
    <div className="flex flex-col gap-3">
      {rows.map((m) => (
        <div key={m.id} className={cn("rounded-2xl border bg-surface p-5", m.read ? "border-line" : "border-accent/60")}>
          <button
            className="flex w-full items-center gap-4 text-left"
            onClick={() => {
              setOpen(open === m.id ? null : m.id);
              if (!m.read) toggleRead(m, true);
            }}
          >
            {!m.read && <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />}
            <div className="min-w-0 flex-1">
              <p className="font-medium">
                {m.name} <span className="text-sm font-normal text-muted">· {m.email}</span>
              </p>
              <p className="truncate text-sm text-muted">{m.message}</p>
            </div>
            <span className="hidden shrink-0 rounded-full border border-line px-3 py-1 text-xs md:block">{m.budget}</span>
            <span className="shrink-0 text-xs text-muted">{new Date(m.created_at).toLocaleString()}</span>
          </button>
          {open === m.id && (
            <div className="mt-5 border-t border-line pt-5">
              <p className="whitespace-pre-wrap text-fg/85">{m.message}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your project inquiry")}`} className="btn-primary !py-2.5 text-sm">
                  ইমেইলে উত্তর দিন
                </a>
                <button onClick={() => toggleRead(m)} className="btn-ghost !py-2.5 text-sm">
                  {m.read ? "অপঠিত চিহ্নিত করুন" : "পঠিত চিহ্নিত করুন"}
                </button>
                <button onClick={() => remove(m)} className="btn-ghost !py-2.5 text-sm !text-rose-400">
                  মুছুন
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
