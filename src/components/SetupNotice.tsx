// Shown on local dev when .env.local isn't filled in yet, instead of crashing.
export function SetupNotice() {
  return (
    <p className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-900">
      Supabase isn&apos;t configured yet. Copy <code>.env.local.example</code> to{" "}
      <code>.env.local</code>, fill in the values, then restart{" "}
      <code>npm run dev</code>.
    </p>
  );
}
