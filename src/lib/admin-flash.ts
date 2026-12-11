// Small helper for plain <form action> pages: after an action, redirect back to
// the page with a short message in the URL so the page can show it.
import { redirect } from "next/navigation";

export function back(path: string, kind: "ok" | "error", message: string): never {
  redirect(`${path}?${kind}=${encodeURIComponent(message.slice(0, 200))}`);
}
