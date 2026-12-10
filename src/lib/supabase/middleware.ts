// Session-refresh helper used by src/proxy.ts (Next.js 16 renamed
// "middleware" to "proxy"; the helper keeps the familiar name).
// Auth tokens expire, so on each request we refresh them and write the new
// cookies to both the request and the response. It also keeps signed-out
// visitors out of /admin (a fast first gate; the admin pages and every server
// action check again, and the database enforces it a third time).
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Do not put code between createServerClient and this call. It validates
  // the token and triggers the cookie refresh above.
  const { data } = await supabase.auth.getClaims();
  const signedIn = Boolean(data?.claims);
  const path = request.nextUrl.pathname;

  const redirectTo = (pathname: string) => {
    const url = request.nextUrl.clone();
    url.pathname = pathname;
    url.search = "";
    const response = NextResponse.redirect(url);
    // Keep any refreshed auth cookies on the redirect response.
    supabaseResponse.cookies
      .getAll()
      .forEach((cookie) => response.cookies.set(cookie));
    return response;
  };

  if (!signedIn && path.startsWith("/admin")) return redirectTo("/login");
  if (signedIn && path === "/login") return redirectTo("/admin");

  return supabaseResponse;
}
