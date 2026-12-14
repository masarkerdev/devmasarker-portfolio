import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getServerSupabase } from "@/lib/supabase";

/** এডমিন প্যানেলে সেভ করার পর সাইট সাথে সাথে আপডেট করতে */
export async function POST(req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  const sb = getServerSupabase();
  if (!sb || !token) return NextResponse.json({ ok: false }, { status: 401 });
  const { data, error } = await sb.auth.getUser(token);
  if (error || !data.user) return NextResponse.json({ ok: false }, { status: 401 });
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
