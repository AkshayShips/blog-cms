// Shows the ok/error message that admin-flash puts in the URL.
export function Flash({ ok, error }: { ok?: string; error?: string }) {
  if (!ok && !error) return null;
  return (
    <p
      role={error ? "alert" : "status"}
      className={`mb-5 rounded-xl px-4 py-2.5 text-sm ${
        error ? "bg-emergency-soft text-emergency" : "bg-sage-soft text-sage"
      }`}
    >
      {error ?? ok}
    </p>
  );
}
