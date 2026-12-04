import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { path, referrer, userAgent } = body;

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
               request.headers.get("x-real-ip") ||
               "unknown";

    const supabase = await createServerSupabaseClient();

    // Track page view
    const { error: pvError } = await supabase.rpc("increment_page_view", {
      p_path: path || "/",
    });

    // Track unique visitor
    const visitorHash = Buffer.from(`${ip}:${userAgent || ""}`).toString("base64").slice(0, 32);
    const { error: vError } = await supabase.rpc("upsert_visitor", {
      p_hash: visitorHash,
      p_ip: ip,
      p_user_agent: userAgent || "",
      p_referrer: referrer || "",
    });

    if (pvError || vError) {
      console.error("Analytics error:", pvError || vError);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Analytics track error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
