// Server Supabase client. Use this in Server Components, Route Handlers and
// Server Actions. It reads/writes the auth session through Next.js cookies.
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";

export async function createClient() {
  // The Supabase client reads the clock while it loads the session, which Next.js
  // rejects during prerendering. Waiting for a real request first avoids that error.
  await connection();
  // In this Next.js version cookies() is async, so it must be awaited.
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Server Components can't set cookies. This is safe to ignore
            // because proxy.ts refreshes the session on every request.
          }
        },
      },
    },
  );
}
