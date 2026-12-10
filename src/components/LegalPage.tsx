// Shared frame for About, Contact, Privacy and Terms.
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-12">
      <h1 className="text-[clamp(2.25rem,5vw,3.25rem)] font-medium leading-[1.1]">{title}</h1>
      {updated && (
        <p className="mt-2 text-sm text-muted">Last updated {updated}</p>
      )}
      <div className="post-content mt-8">{children}</div>
    </main>
  );
}
