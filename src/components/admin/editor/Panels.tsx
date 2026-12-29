"use client";
// Small settings panels that open under the toolbar.
import type { Editor } from "@tiptap/react";
import { useState, type KeyboardEvent } from "react";
import { inputClass, primaryBtn, secondaryBtn } from "@/components/admin/ui";
import { createClient } from "@/lib/supabase/client";

const panel = "space-y-2 border-t border-line p-3 text-sm";

// The editor sits inside the post form: Enter here must not publish the post.
const onEnter = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key !== "Enter") return;
  e.preventDefault();
  fn();
};

export function LinkPanel({ editor, close }: { editor: Editor; close: () => void }) {
  const current = editor.getAttributes("link");
  const [href, setHref] = useState<string>(current.href ?? "");
  const [text, setText] = useState("");
  const [newTab, setNewTab] = useState(Boolean(current.newTab));
  const [nofollow, setNofollow] = useState(Boolean(current.nofollow));
  const needsText = editor.state.selection.empty && !editor.isActive("link");

  function apply() {
    let url = href.trim();
    if (!url) return;
    if (!/^(https?:\/\/|mailto:|\/|#)/i.test(url)) url = `https://${url}`;
    const attrs = { href: url, newTab, nofollow };
    if (needsText) {
      editor.chain().focus().insertContent({ type: "text", text: text.trim() || url, marks: [{ type: "link", attrs }] }).run();
    } else {
      editor.chain().focus().extendMarkRange("link").setMark("link", attrs).run();
    }
    close();
  }

  return (
    <div className={panel}>
      <div className="grid gap-2 sm:grid-cols-2">
        <input autoFocus aria-label="Link address" placeholder="https://… or /blog/slug" value={href} onChange={(e) => setHref(e.target.value)} onKeyDown={onEnter(apply)} className={inputClass} />
        {needsText && <input aria-label="Link text" placeholder="Link text" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onEnter(apply)} className={inputClass} />}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2"><input type="checkbox" checked={newTab} onChange={(e) => setNewTab(e.target.checked)} /> Open in a new tab</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={nofollow} onChange={(e) => setNofollow(e.target.checked)} /> Add nofollow</label>
        <button type="button" onClick={apply} className={primaryBtn}>Apply link</button>
        <button type="button" onClick={close} className={secondaryBtn}>Cancel</button>
      </div>
    </div>
  );
}

const SIZES = [["", "Full width"], ["#medium", "Medium"], ["#small", "Small"]] as const;

// Newest uploads first: the bucket is organised as year/month/file.
async function libraryImages(): Promise<string[]> {
  const bucket = createClient().storage.from("blog-images");
  const list = async (path: string) => (await bucket.list(path, { limit: 100, sortBy: { column: "name", order: "desc" } })).data ?? [];
  const out: string[] = [];
  for (const year of await list("")) {
    for (const month of await list(year.name)) {
      const dir = `${year.name}/${month.name}`;
      for (const f of await list(dir)) {
        if (f.id) out.push(bucket.getPublicUrl(`${dir}/${f.name}`).data.publicUrl);
      }
      if (out.length >= 48) return out.slice(0, 48);
    }
  }
  return out;
}

export function ImagePanel({ editor, selected, insertFiles, close }: {
  editor: Editor;
  selected: boolean;
  insertFiles: (files: File[]) => Promise<void>;
  close: () => void;
}) {
  const attrs = editor.getAttributes("image");
  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [library, setLibrary] = useState<string[] | null>(null);
  const src = String(attrs.src ?? "");
  const size = /#(small|medium)$/.exec(src)?.[0] ?? "";

  function insert(address: string) {
    if (!address.trim()) return;
    editor.chain().focus().insertContent({ type: "image", attrs: { src: address.trim(), alt: alt.trim() } }).run();
    close();
  }

  if (selected) {
    return (
      <div className={panel}>
        <label className="block font-medium">
          Alt text for the selected picture
          <input aria-label="Alt text" value={String(attrs.alt ?? "")} onChange={(e) => editor.commands.updateAttributes("image", { alt: e.target.value })} onKeyDown={onEnter(() => editor.commands.focus())} className={`${inputClass} mt-1`} />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <span>Size:</span>
          {SIZES.map(([hash, label]) => (
            <button key={label} type="button" aria-pressed={size === hash} onClick={() => editor.commands.updateAttributes("image", { src: src.replace(/#(small|medium)$/, "") + hash })} className={size === hash ? primaryBtn : secondaryBtn}>
              {label}
            </button>
          ))}
          <button type="button" onClick={() => editor.chain().focus().deleteSelection().run()} className="ml-auto text-emergency hover:underline">Remove picture</button>
        </div>
      </div>
    );
  }

  return (
    <div className={panel}>
      <div className="flex flex-wrap items-center gap-2">
        <label className={`${primaryBtn} cursor-pointer`}>
          Upload from your device
          <input type="file" multiple accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" onChange={(e) => { const files = Array.from(e.target.files ?? []); e.target.value = ""; close(); void insertFiles(files); }} />
        </label>
        <button type="button" className={secondaryBtn} onClick={async () => setLibrary(await libraryImages())}>Choose from media library</button>
      </div>
      <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
        <input aria-label="Picture address" placeholder="Or paste a picture address" value={url} onChange={(e) => setUrl(e.target.value)} onKeyDown={onEnter(() => insert(url))} className={inputClass} />
        <input aria-label="Alt text" placeholder="Alt text: describe the picture" value={alt} onChange={(e) => setAlt(e.target.value)} onKeyDown={onEnter(() => insert(url))} className={inputClass} />
        <button type="button" className={secondaryBtn} onClick={() => insert(url)}>Insert</button>
      </div>
      {library && (library.length === 0 ? (
        <p className="text-muted">No uploaded pictures yet.</p>
      ) : (
        <div className="grid max-h-56 grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-6">
          {library.map((u, i) => (
            <button key={u} type="button" aria-label={`Insert library picture ${i + 1}`} onClick={() => insert(u)} className="overflow-hidden rounded-lg border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={u} alt="" loading="lazy" className="aspect-video w-full object-cover" />
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

function matches(editor: Editor, query: string): { from: number; to: number }[] {
  const out: { from: number; to: number }[] = [];
  const q = query.toLowerCase();
  if (!q) return out;
  editor.state.doc.descendants((node, pos) => {
    if (!node.isTextblock) return true;
    // One character per position, so offsets map straight to document positions.
    const text = node.textBetween(0, node.content.size, undefined, "\ufffc").toLowerCase();
    for (let i = text.indexOf(q); i !== -1; i = text.indexOf(q, i + q.length)) {
      out.push({ from: pos + 1 + i, to: pos + 1 + i + q.length });
    }
    return false;
  });
  return out;
}

export function FindPanel({ editor }: { editor: Editor }) {
  const [query, setQuery] = useState("");
  const [replacement, setReplacement] = useState("");
  const [note, setNote] = useState("");

  function next() {
    const all = matches(editor, query);
    if (!all.length) return setNote("No matches.");
    const hit = all.find((m) => m.from >= editor.state.selection.to) ?? all[0];
    editor.chain().focus().setTextSelection(hit).scrollIntoView().run();
    setNote(`Match ${all.indexOf(hit) + 1} of ${all.length}.`);
  }

  function replace() {
    const { from, to } = editor.state.selection;
    if (editor.state.doc.textBetween(from, to).toLowerCase() !== query.toLowerCase()) return next();
    editor.view.dispatch(editor.state.tr.insertText(replacement, from, to));
    next();
  }

  function replaceAll() {
    const all = matches(editor, query);
    const tr = editor.state.tr;
    for (const m of [...all].reverse()) tr.insertText(replacement, m.from, m.to);
    editor.view.dispatch(tr);
    setNote(`Replaced ${all.length}.`);
  }

  return (
    <div className={panel}>
      <div className="grid gap-2 sm:grid-cols-2">
        <input autoFocus aria-label="Find" placeholder="Find" value={query} onChange={(e) => { setQuery(e.target.value); setNote(""); }} onKeyDown={onEnter(next)} className={inputClass} />
        <input aria-label="Replace with" placeholder="Replace with" value={replacement} onChange={(e) => setReplacement(e.target.value)} onKeyDown={onEnter(replace)} className={inputClass} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={secondaryBtn} onClick={next}>Find next</button>
        <button type="button" className={secondaryBtn} onClick={replace}>Replace</button>
        <button type="button" className={secondaryBtn} onClick={replaceAll}>Replace all</button>
        <span role="status" className="text-muted">{note}</span>
      </div>
    </div>
  );
}
