// Runs before every matched request. Right now it only keeps the Supabase
// login session fresh. Later it will also guard /admin.
import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function proxy(request: NextRequest) {
  // Skip when env vars aren't set yet so the app still boots on first run.
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return;
  }
  return updateSession(request);
}

export const config = {
  // Everything except static files and images.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
