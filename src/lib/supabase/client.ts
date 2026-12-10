// Browser Supabase client. Use this ONLY in Client Components ("use client").
// It uses the publishable key, which is safe to expose; Row Level Security
// in the database is what actually protects your data.
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
