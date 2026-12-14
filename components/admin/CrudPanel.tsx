"use client";

import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { STORAGE_BUCKET } from "@/lib/supabase";
import { slugify } from "@/lib/utils";

export type Field = {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "checkbox" | "tags" | "image" | "images" | "url";
  required?: boolean;
  half?: boolean;
  hint?: string;
};

type Row = Record<string, unknown> & { id?: string };

export async function uploadFile(sb: SupabaseClient, file: File, folder: string) {
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from(STORAGE_BUCKET).upload(path, file, { cacheControl: "31536000", upsert: false });
  if (error) throw error;
  return sb.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;
}

export async function revalidateSite(sb: SupabaseClient) {
  const { data } = await sb.auth.getSession();
  const token = data.session?.access_token;
  if (!token) return;
  await fetch("/api/revalidate", { method: "POST", headers: { Authorization: `Bearer ${token}` } }).catch(() => {});
}

export default function CrudPanel({
  sb,
  table,
  fields,
  titleKey,
  subtitleKey,
  emptyRow,
  folder,
}: {
  sb: SupabaseClient;
  table: string;
  fields: Field[];
  titleKey: string;
  subtitleKey?: string;
  emptyRow: Row;
  folder: string;
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Row | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await sb.from(table).select("*").order("sort_order", { ascending: true });
    if (error) setError(error.message);
    setRows((data as Row[]) || []);
    setLoading(false);
  }, [sb, table]);

  useEffect(() => {
    load();
  }, [load]);

  const set = (key: string, value: unknown) => setEditing((r) => (r ? { ...r, [key]: value } : r));

  async function save() {
    if (!editing) return;
    for (const f of fields) {
      if (f.required && !String(editing[f.key] ?? "").trim()) {
        setError(`"${f.label}" দিতে হবে`);
        return;
      }
    }
    setSaving(true);
    setError(null);
    const payload: Row = { ...editing };
    if ("slug" in payload && !String(payload.slug || "").trim()) payload.slug = slugify(String(payload[titleKey] || ""));
    delete payload.created_at;
    if (!payload.id) delete payload.id;
    const { error } = await sb.from(table).upsert(payload).select();
    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    setEditing(null);
    await load();
    revalidateSite(sb);
  }

  async function remove(row: Row) {
    if (!row.id || !confirm(`"${row[titleKey]}" মুছে ফেলবেন? এটা আর ফেরত আনা যাবে না।`)) return;
    const { error } = await sb.from(table).delete().eq("id", row.id);
    if (error) setError(error.message);
    await load();
    revalidateSite(sb);
  }

  async function onUpload(f: Field, files: FileList | null) {
    if (!files?.length) return;
    setUploading(f.key);
    setError(null);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) urls.push(await uploadFile(sb, file, folder));
      if (f.type === "image") set(f.key, urls[0]);
      else set(f.key, [...((editing?.[f.key] as string[]) || []), ...urls]);
    } catch (e) {
      setError((e as Error).message);
    }
    setUploading(null);
  }

  if (editing) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-6 md:p-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold">{editing.id ? "এডিট করুন" : "নতুন যোগ করুন"}</h2>
          <button onClick={() => setEditing(null)} className="text-sm text-muted hover:text-fg">
            ✕ বাতিল
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {fields.map((f) => {
            const v = editing[f.key];
            const wrap = f.half ? "" : "md:col-span-2";
            const label = (
              <span className="mb-2 block text-sm text-muted">
                {f.label} {f.required && <span className="text-accent">*</span>}
                {f.hint && <span className="ml-2 text-xs opacity-70">({f.hint})</span>}
              </span>
            );
            const inputCls = "w-full rounded-xl border border-white/10 bg-bg px-4 py-3 outline-none focus:border-accent";

            if (f.type === "checkbox")
              return (
                <label key={f.key} className={`flex items-center gap-3 ${wrap}`}>
                  <input type="checkbox" checked={Boolean(v)} onChange={(e) => set(f.key, e.target.checked)} className="h-5 w-5 accent-violet-500" />
                  <span>{f.label}</span>
                </label>
              );
            if (f.type === "textarea")
              return (
                <label key={f.key} className={wrap}>
                  {label}
                  <textarea rows={5} value={String(v ?? "")} onChange={(e) => set(f.key, e.target.value)} className={inputCls} />
                </label>
              );
            if (f.type === "tags")
              return (
                <label key={f.key} className={wrap}>
                  {label}
                  <input
                    value={((v as string[]) || []).join(", ")}
                    onChange={(e) =>
                      set(
                        f.key,
                        e.target.value.split(",").map((s) => s.trimStart())
                      )
                    }
                    onBlur={(e) => set(f.key, e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
                    className={inputCls}
                  />
                </label>
              );
            if (f.type === "image")
              return (
                <div key={f.key} className={wrap}>
                  {label}
                  <div className="flex items-center gap-4">
                    {v ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={String(v)} alt="" className="h-20 w-32 rounded-lg object-cover" />
                    ) : (
                      <div className="flex h-20 w-32 items-center justify-center rounded-lg border border-dashed border-white/15 text-xs text-muted">No image</div>
                    )}
                    <label className="btn-ghost cursor-pointer !py-2.5 text-sm">
                      {uploading === f.key ? "আপলোড হচ্ছে…" : "ছবি বাছাই"}
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => onUpload(f, e.target.files)} />
                    </label>
                    {Boolean(v) && (
                      <button onClick={() => set(f.key, "")} className="text-sm text-rose-400">
                        সরান
                      </button>
                    )}
                  </div>
                </div>
              );
            if (f.type === "images") {
              const list = (v as string[]) || [];
              return (
                <div key={f.key} className={wrap}>
                  {label}
                  <div className="flex flex-wrap gap-3">
                    {list.map((src, i) => (
                      <div key={src + i} className="group relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt="" className="h-20 w-32 rounded-lg object-cover" />
                        <button
                          onClick={() => set(f.key, list.filter((_, j) => j !== i))}
                          className="absolute right-1 top-1 rounded-full bg-black/70 px-2 text-xs text-rose-300"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    <label className="flex h-20 w-32 cursor-pointer items-center justify-center rounded-lg border border-dashed border-white/15 text-xs text-muted hover:border-accent">
                      {uploading === f.key ? "আপলোড…" : "+ ছবি যোগ"}
                      <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => onUpload(f, e.target.files)} />
                    </label>
                  </div>
                </div>
              );
            }
            return (
              <label key={f.key} className={wrap}>
                {label}
                <input
                  type={f.type === "number" ? "number" : f.type === "url" ? "url" : "text"}
                  value={String(v ?? "")}
                  onChange={(e) => set(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)}
                  className={inputCls}
                />
              </label>
            );
          })}
        </div>

        {error && <p className="mt-6 text-sm text-rose-400">{error}</p>}
        <div className="mt-8 flex gap-3">
          <button onClick={save} disabled={saving || Boolean(uploading)} className="btn-primary disabled:opacity-50">
            {saving ? "সেভ হচ্ছে…" : "সেভ করুন"}
          </button>
          <button onClick={() => setEditing(null)} className="btn-ghost">
            বাতিল
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted">{loading ? "লোড হচ্ছে…" : `মোট ${rows.length}টি`}</p>
        <button onClick={() => setEditing({ ...emptyRow, sort_order: rows.length + 1 })} className="btn-primary !py-3">
          + নতুন যোগ করুন
        </button>
      </div>
      {error && <p className="mb-4 text-sm text-rose-400">{error}</p>}
      <div className="flex flex-col gap-3">
        {rows.map((r) => (
          <div key={String(r.id)} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4">
            {(r.cover_url || r.avatar_url) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={String(r.cover_url || r.avatar_url)} alt="" className="h-14 w-20 rounded-lg object-cover" />
            ) : (
              <div className="h-14 w-20 rounded-lg bg-gradient-to-br from-accent to-accent-deep" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">
                {String(r[titleKey] ?? "")}
                {r.featured === false && <span className="ml-2 text-xs text-muted">(hidden from featured)</span>}
              </p>
              {subtitleKey && <p className="truncate text-sm text-muted">{String(r[subtitleKey] ?? "")}</p>}
            </div>
            <span className="hidden text-xs text-muted md:block">#{String(r.sort_order ?? "")}</span>
            <button onClick={() => setEditing(r)} className="rounded-full border border-line px-4 py-2 text-sm hover:border-accent">
              এডিট
            </button>
            <button onClick={() => remove(r)} className="rounded-full border border-line px-4 py-2 text-sm text-rose-400 hover:border-rose-400">
              মুছুন
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
