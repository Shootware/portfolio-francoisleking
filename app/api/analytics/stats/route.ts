import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();

    // Get total page views
    const { data: pageViews, error: pvError } = await supabase.rpc("get_total_page_views");
    if (pvError) throw pvError;

    // Get total unique visitors
    const { data: visitors, error: vError } = await supabase.rpc("get_total_visitors");
    if (vError) throw vError;

    // Get page views by path (top pages)
    const { data: topPages, error: tpError } = await supabase.rpc("get_top_pages", { p_limit: 10 });
    if (tpError) throw tpError;

    // Get visits over time (last 30 days)
    const { data: visitsOverTime, error: votError } = await supabase.rpc("get_visits_over_time", { p_days: 30 });
    if (votError) throw votError;

    return NextResponse.json({
      totalPageViews: pageViews || 0,
      totalVisitors: visitors || 0,
      topPages: topPages || [],
      visitsOverTime: visitsOverTime || [],
    });
  } catch (error) {
    console.error("Analytics stats error:", error);
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}
