import Link from "next/link";
import { Miso } from "@/components/Mascot";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-24 text-center">
      <Miso pose="alert" className="mx-auto w-40" />
      <h1 className="mt-6 text-4xl">We can&apos;t find that page</h1>
      <p className="mt-3 text-muted">The link may be old or mistyped. Try the home page or one of the pet guides.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-accent px-7 font-semibold text-on-accent hover:brightness-110">Go to home</Link>
        <Link href="/dogs" className="inline-flex min-h-12 items-center rounded-full border border-edge bg-surface px-7 font-semibold hover:border-accent">Dog guides</Link>
      </div>
    </main>
  );
}
