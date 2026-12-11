// Wraps every /admin page. It re-checks the login on the server (the proxy's
// redirect is only a fast first gate) and shows setup instructions to anyone
// who is signed in but not yet on the admin list.
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { signOut } from "@/app/login/actions";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { secondaryBtn } from "@/components/admin/ui";
import { getAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense
      fallback={
        <p className="mx-auto max-w-6xl px-4 py-10 text-foreground/50">Loading…</p>
      }
    >
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}

async function AdminGate({ children }: { children: React.ReactNode }) {
  const { user, isAdmin } = await getAdmin();
  if (!user) redirect("/login");

  if (!isAdmin) {
    return (
      <main className="mx-auto w-full max-w-2xl px-4 py-12">
        <h1 className="text-2xl font-semibold tracking-tight">Almost there</h1>
        <p className="mt-3 text-foreground/70">
          You&apos;re signed in as <strong>{user.email}</strong>, but this
          account isn&apos;t on the admin list yet. Run this once in the
          Supabase dashboard (SQL Editor), then reload this page:
        </p>
        <pre className="mt-4 overflow-x-auto rounded-md bg-foreground/5 p-4 text-sm">
          {`insert into public.admin_users (user_id)\nvalues ('${user.id}');`}
        </pre>
        <form action={signOut} className="mt-6">
          <button type="submit" className={secondaryBtn}>
            Sign out
          </button>
        </form>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <AdminSidebar
        signOutSlot={
          <form action={signOut}>
            <button type="submit" className="text-sm text-muted hover:text-foreground">
              Sign out ({user.email})
            </button>
          </form>
        }
      />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
