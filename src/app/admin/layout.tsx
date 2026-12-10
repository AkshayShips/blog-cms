// Wraps every /admin page. It re-checks the login on the server (the proxy's
// redirect is only a fast first gate) and shows setup instructions to anyone
// who is signed in but not yet on the admin list.
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { signOut } from "@/app/login/actions";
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
    <div>
      <nav className="border-b border-foreground/10 bg-foreground/[0.03]">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-5 px-4 py-2 text-sm">
          <Link href="/admin" className="font-medium">
            Posts
          </Link>
          <Link href="/admin/posts/new" className="font-medium">
            New post
          </Link>
          <Link href="/admin/seo" className="font-medium">
            SEO health
          </Link>
          <Link href="/" className="text-foreground/60 hover:text-foreground">
            View site
          </Link>
          <form action={signOut} className="ml-auto">
            <button
              type="submit"
              className="text-foreground/60 hover:text-foreground"
            >
              Sign out
            </button>
          </form>
        </div>
      </nav>
      {children}
    </div>
  );
}
