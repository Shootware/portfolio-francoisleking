-- ============================================================
-- ANALYTICS / VISITOR TRACKING
-- Run this in Supabase SQL Editor AFTER schema.sql
-- ============================================================

-- Page views table (aggregated by path)
CREATE TABLE IF NOT EXISTS page_views (
  path TEXT PRIMARY KEY,
  count BIGINT NOT NULL DEFAULT 0,
  last_visited TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Visitors table (unique visitors by hash)
CREATE TABLE IF NOT EXISTS visitors (
  hash TEXT PRIMARY KEY,
  ip_hash TEXT NOT NULL, -- hashed IP for privacy
  user_agent TEXT,
  referrer TEXT,
  first_visit TIMESTAMPTZ DEFAULT NOW(),
  last_visit TIMESTAMPTZ DEFAULT NOW(),
  visit_count BIGINT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily visits for charts
CREATE TABLE IF NOT EXISTS daily_visits (
  date DATE PRIMARY KEY,
  page_views BIGINT NOT NULL DEFAULT 0,
  unique_visitors BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_visits ENABLE ROW LEVEL SECURITY;

-- Admin can read all analytics (using service role)
CREATE POLICY "Admin can read page_views" ON page_views FOR SELECT USING (true);
CREATE POLICY "Admin can read visitors" ON visitors FOR SELECT USING (true);
CREATE POLICY "Admin can read daily_visits" ON daily_visits FOR SELECT USING (true);

-- ============================================================
-- RPC FUNCTIONS FOR ANALYTICS
-- ============================================================

-- Increment page view count for a path
CREATE OR REPLACE FUNCTION increment_page_view(p_path TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO page_views (path, count, last_visited)
  VALUES (p_path, 1, NOW())
  ON CONFLICT (path) DO UPDATE SET
    count = page_views.count + 1,
    last_visited = NOW();
END;
$$;

-- Upsert visitor (track unique visitors)
CREATE OR REPLACE FUNCTION upsert_visitor(
  p_hash TEXT,
  p_ip TEXT,
  p_user_agent TEXT,
  p_referrer TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  ip_hash TEXT;
BEGIN
  -- Hash IP for privacy (using pgcrypto)
  ip_hash := encode(digest(p_ip, 'sha256'), 'hex');

  INSERT INTO visitors (hash, ip_hash, user_agent, referrer, first_visit, last_visit, visit_count)
  VALUES (p_hash, ip_hash, p_user_agent, p_referrer, NOW(), NOW(), 1)
  ON CONFLICT (hash) DO UPDATE SET
    last_visit = NOW(),
    visit_count = visitors.visit_count + 1,
    referrer = COALESCE(p_referrer, visitors.referrer);
END;
$$;

-- Get total page views
CREATE OR REPLACE FUNCTION get_total_page_views()
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  total BIGINT;
BEGIN
  SELECT COALESCE(SUM(count), 0) INTO total FROM page_views;
  RETURN total;
END;
$$;

-- Get total unique visitors
CREATE OR REPLACE FUNCTION get_total_visitors()
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  total BIGINT;
BEGIN
  SELECT COUNT(*) INTO total FROM visitors;
  RETURN total;
END;
$$;

-- Get top pages by views
CREATE OR REPLACE FUNCTION get_top_pages(p_limit INTEGER DEFAULT 10)
RETURNS TABLE (path TEXT, views BIGINT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT pv.path, pv.count
  FROM page_views pv
  ORDER BY pv.count DESC
  LIMIT p_limit;
END;
$$;

-- Get visits over time (last N days)
CREATE OR REPLACE FUNCTION get_visits_over_time(p_days INTEGER DEFAULT 30)
RETURNS TABLE (date DATE, page_views BIGINT, unique_visitors BIGINT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    dv.date,
    dv.page_views,
    dv.unique_visitors
  FROM daily_visits dv
  WHERE dv.date >= CURRENT_DATE - p_days
  ORDER BY dv.date ASC;
END;
$$;

-- Function to aggregate daily visits (run via cron job)
CREATE OR REPLACE FUNCTION aggregate_daily_visits()
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  target_date DATE := CURRENT_DATE - 1; -- Yesterday
  pv_count BIGINT;
  uv_count BIGINT;
BEGIN
  -- Count page views for yesterday
  SELECT COALESCE(SUM(count), 0) INTO pv_count
  FROM page_views
  WHERE last_visited >= target_date AND last_visited < target_date + 1;

  -- Count unique visitors for yesterday
  SELECT COUNT(*) INTO uv_count
  FROM visitors
  WHERE last_visit >= target_date AND last_visit < target_date + 1;

  -- Upsert into daily_visits
  INSERT INTO daily_visits (date, page_views, unique_visitors)
  VALUES (target_date, pv_count, uv_count)
  ON CONFLICT (date) DO UPDATE SET
    page_views = EXCLUDED.page_views,
    unique_visitors = EXCLUDED.unique_visitors;
END;
$$;

-- Grant execute to service_role (for API routes)
GRANT EXECUTE ON FUNCTION increment_page_view(TEXT) TO service_role;
GRANT EXECUTE ON FUNCTION upsert_visitor(TEXT, TEXT, TEXT, TEXT) TO service_role;
GRANT EXECUTE ON FUNCTION get_total_page_views() TO service_role;
GRANT EXECUTE ON FUNCTION get_total_visitors() TO service_role;
GRANT EXECUTE ON FUNCTION get_top_pages(INTEGER) TO service_role;
GRANT EXECUTE ON FUNCTION get_visits_over_time(INTEGER) TO service_role;
GRANT EXECUTE ON FUNCTION aggregate_daily_visits() TO service_role;
