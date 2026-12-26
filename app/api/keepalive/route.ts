import { NextResponse } from "next/server";
import { getServiceSupabaseClient } from "@/lib/server-supabase";

export const dynamic = "force-dynamic";

// Kalles hver dag av Vercel Cron (vercel.json). Supabase sin gratisplan setter
// databasen på pause etter en uke med lite aktivitet, og da er hele appen nede
// (det skjedde i desember 2026). Et lite oppslag hver dag holder den i gang.
export async function GET() {
  const supabase = getServiceSupabaseClient();
  if (!supabase) return NextResponse.json({ ok: false, error: "Mangler service role key." }, { status: 500 });
  const res = await supabase.from("families").select("id", { count: "exact", head: true });
  if (res.error) return NextResponse.json({ ok: false, error: "Databasen svarer ikke." }, { status: 503 });
  return NextResponse.json({ ok: true, at: new Date().toISOString() });
}
