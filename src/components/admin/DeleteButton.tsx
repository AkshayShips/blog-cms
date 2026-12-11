"use client";
import { useState, useTransition } from "react";
import { deletePost } from "@/app/admin/actions";

export function DeleteButton({ id, title }: { id: string; title: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  return (
    <span>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
          startTransition(async () => {
            const result = await deletePost(id);
            setError(result.error ?? null);
          });
        }}
        className="text-sm text-emergency hover:underline disabled:opacity-50"
      >
        {pending ? "Deleting…" : "Delete"}
      </button>
      {error && <span className="ml-2 text-xs text-emergency">{error}</span>}
    </span>
  );
}
