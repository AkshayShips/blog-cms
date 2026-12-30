"use client";
// Turns whole article files (or a zip of them) into drafts in one go.
import { useRouter } from "next/navigation";
import { useState } from "react";
import { savePost } from "@/app/admin/actions";
import { secondaryBtn } from "@/components/admin/ui";
import { looksLikeArticlePaste, parseArticlePaste } from "@/lib/article-paste";
import { unzipText } from "@/lib/unzip";

type Result = { name: string; ok: boolean; note: string };

export function ImportDrafts() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<Result[]>([]);

  async function onFiles(list: File[]) {
    if (!list.length) return;
    setBusy(true);
    setResults([]);
    const add = (r: Result) => setResults((all) => [...all, r]);

    for (const file of list) {
      let entries: { name: string; text: string }[];
      try {
        entries = /\.zip$/i.test(file.name)
          ? await unzipText(await file.arrayBuffer())
          : [{ name: file.name, text: await file.text() }];
      } catch (e) {
        add({ name: file.name, ok: false, note: e instanceof Error ? e.message : "Could not read the file." });
        continue;
      }
      for (const { name, text } of entries) {
        if (!looksLikeArticlePaste(text)) {
          add({ name, ok: false, note: "Skipped: not an article file." });
          continue;
        }
        const f = parseArticlePaste(text).fields;
        // Always a draft, and never with a reviewer. An existing slug is refused, so nothing is overwritten.
        const saved = await savePost({
          title: f.title ?? "",
          slug: f.slug ?? "",
          content: f.content ?? "",
          excerpt: f.excerpt ?? "",
          seoTitle: f.seoTitle ?? "",
          seoDescription: f.seoDescription ?? "",
          focusKeyword: f.focusKeyword ?? "",
          coverImageUrl: "",
          coverImageAlt: f.coverImageAlt ?? "",
          categoryName: f.categoryName ?? "",
          tags: f.tags ?? "",
          reviewedBy: "",
          bylineId: "",
          reviewerId: "",
          status: "draft",
        }).catch(() => ({ error: "Could not reach the server. Try this file again." }));
        add({ name, ok: !saved.error, note: saved.error ?? `Saved as draft: ${f.title}` });
      }
    }
    setBusy(false);
    router.refresh();
  }

  return (
    <div className="mb-6">
      <label className={`${secondaryBtn} cursor-pointer`}>
        {busy ? "Importing…" : "Import article files as drafts"}
        <input
          type="file"
          multiple
          accept=".md,.txt,.zip"
          className="sr-only"
          disabled={busy}
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            e.target.value = "";
            void onFiles(files);
          }}
        />
      </label>
      <p className="mt-2 text-xs text-muted">Choose a batch zip, or several .md files. Nothing is published.</p>
      {results.length > 0 && (
        <ul role="status" className="mt-3 space-y-1 text-sm">
          {results.map((r, i) => (
            <li key={`${r.name}-${i}`} className={r.ok ? "text-sage" : "text-emergency"}>
              {r.name}: {r.note}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
