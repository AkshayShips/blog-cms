// Cookie-free Supabase client for PUBLIC reads (blog posts, categories, tags).
// It never reads the visitor's session, so its results are the same for
// everyone and can be cached and prerendered. Row Level Security still
// applies: this client acts as the anonymous role and only sees published rows.
import { createClient } from "@supabase/supabase-js";

export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
