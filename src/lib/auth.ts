// Admin checks used by the dashboard pages and every server action.
//
// Two separate questions:
//   1. Is someone signed in?          -> supabase.auth.getUser()
//   2. Are they on the admin list?    -> the is_admin() database function
// The database enforces the same rule through Row Level Security, so even if
// this code had a bug, a non-admin still could not change any data.
import { createClient } from "@/lib/supabase/server";

export async function getAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { supabase, user: null, isAdmin: false };

  const { data } = await supabase.rpc("is_admin");
  return { supabase, user, isAdmin: data === true };
}

/** For server actions: returns the admin's client, or throws. */
export async function requireAdmin() {
  const { supabase, user, isAdmin } = await getAdmin();
  if (!user || !isAdmin) throw new Error("Not authorized.");
  return { supabase, user };
}
