"use client";
// Uploads images straight from the browser to Supabase Storage (admins only,
// enforced by storage policies), then records them in the media table.
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { primaryBtn } from "@/components/admin/ui";

const MAX = 5 * 1024 * 1024;

function dimensions(file: File): Promise<{ width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

export function MediaUploader() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ error?: string; ok?: string } | null>(null);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setMsg(null);
    const supabase = createClient();
    let done = 0;
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) { setMsg({ error: `${file.name} is not an image.` }); continue; }
      if (file.size > MAX) { setMsg({ error: `${file.name} is over 5 MB. Compress it first (squoosh.app).` }); continue; }
      const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "");
      const path = `${new Date().getFullYear()}/${crypto.randomUUID().slice(0, 8)}-${safe}`;
      const up = await supabase.storage.from("media").upload(path, file, { contentType: file.type, cacheControl: "31536000" });
      if (up.error) { setMsg({ error: `${file.name}: ${up.error.message}` }); continue; }
      const { data } = supabase.storage.from("media").getPublicUrl(path);
      const dim = await dimensions(file);
      const { error } = await supabase.from("media").insert({
        path, url: data.publicUrl, mime: file.type, size_bytes: file.size,
        width: dim?.width ?? null, height: dim?.height ?? null,
      });
      if (error) setMsg({ error: `${file.name}: ${error.message}` });
      else done++;
    }
    setBusy(false);
    if (done) setMsg((m) => m?.error ? m : { ok: `Uploaded ${done} ${done === 1 ? "image" : "images"}. Add alt text below.` });
    router.refresh();
  }

  return (
    <div className="mb-6">
      <label className={`${primaryBtn} inline-block cursor-pointer`}>
        {busy ? "Uploading…" : "Upload images"}
        <input type="file" accept="image/*" multiple className="sr-only" disabled={busy} onChange={(e) => onFiles(e.target.files)} />
      </label>
      <span className="ml-3 text-xs text-muted">JPG, PNG, WebP or AVIF, up to 5 MB each.</span>
      {msg?.error && <p role="alert" className="mt-3 text-sm text-emergency">{msg.error}</p>}
      {msg?.ok && <p role="status" className="mt-3 text-sm text-sage">{msg.ok}</p>}
    </div>
  );
}
