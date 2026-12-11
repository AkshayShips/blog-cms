"use server";
// Public newsletter signup. The database function only ever ADDS an address;
// visitors cannot read the list.
import { createPublicClient } from "@/lib/supabase/public";

export type SubscribeState = { ok?: boolean; message?: string };

export async function subscribe(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  // Hidden field that real visitors never fill in; bots often do.
  if (String(formData.get("website") ?? "")) return { ok: true, message: "Thanks, you are on the list." };
  const email = String(formData.get("email") ?? "").trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 254) {
    return { message: "Enter a valid email address." };
  }
  const { error } = await createPublicClient().rpc("subscribe_newsletter", {
    subscriber_email: email,
    subscriber_source: String(formData.get("source") ?? "footer"),
  });
  if (error) return { message: "Something went wrong. Please try again in a moment." };
  return { ok: true, message: "Thanks, you are on the list." };
}
