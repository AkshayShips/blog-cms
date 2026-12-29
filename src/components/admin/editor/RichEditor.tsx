"use client";
// The visual article editor. It shows the post as readers see it and hands
// Markdown back to the post form.
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import { useEffect, useRef, useState } from "react";
import { Markdown } from "@/components/Markdown";
import { docToMarkdown, markdownToHtml, type Node } from "@/lib/editor/markdown";
import { looksLikeArticlePaste } from "@/lib/article-paste";
import { slotsForPreview } from "@/lib/image-slots";
import { editorExtensions } from "./extensions";
import { Toolbar } from "./Toolbar";

export type EditorMode = "visual" | "code" | "preview";

const PLACEHOLDER =
  "Paste the whole article file here. It appears formatted, and the title, slug, category, tags and other fields fill themselves. Or start writing…";

export function RichEditor({
  value,
  onChange,
  onArticlePaste,
  uploadImage,
}: {
  value: string;
  onChange: (markdown: string) => void;
  onArticlePaste: (text: string) => void;
  uploadImage: (file: File) => Promise<string | null>;
}) {
  const [mode, setMode] = useState<EditorMode>("visual");
  const [full, setFull] = useState(false);
  // The Markdown the editor currently shows, to tell outside changes from typing.
  const shown = useRef(value);
  const editorRef = useRef<Editor | null>(null);
  const handlers = useRef({ onChange, onArticlePaste, uploadImage });
  useEffect(() => {
    handlers.current = { onChange, onArticlePaste, uploadImage };
  });

  async function insertFiles(files: File[], at?: number) {
    for (const file of files) {
      const url = await handlers.current.uploadImage(file);
      const editor = editorRef.current;
      if (!url || !editor) continue;
      const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      const chain = editor.chain().focus();
      if (at !== undefined) chain.setTextSelection(at);
      chain.insertContent({ type: "image", attrs: { src: url, alt } }).run();
    }
  }

  const editor = useEditor({
    immediatelyRender: false,
    extensions: editorExtensions(PLACEHOLDER),
    content: markdownToHtml(value),
    editorProps: {
      attributes: { class: "post-content editor-body", "aria-label": "Article body", role: "textbox", "aria-multiline": "true" },
      handlePaste(_view, event) {
        const data = event.clipboardData;
        if (!data) return false;
        const files = Array.from(data.files).filter((f) => f.type.startsWith("image/"));
        const text = data.getData("text/plain");
        if (files.length && !text) {
          void insertFiles(files);
          return true;
        }
        if (looksLikeArticlePaste(text)) {
          handlers.current.onArticlePaste(text);
          return true;
        }
        // Plain Markdown (not copied from a web page) is formatted as it lands.
        const isMarkdown = /^(#{1,6}\s|[-*]\s|\d+\.\s|>\s|\|.+\|)|\*\*[^*\n]+\*\*|\[[^\]\n]+\]\([^)\s]+\)/m.test(text);
        if (isMarkdown && !data.getData("text/html") && !editorRef.current?.isActive("codeBlock")) {
          editorRef.current?.commands.insertContent(markdownToHtml(text));
          return true;
        }
        return false;
      },
      handleDrop(view, event, _slice, moved) {
        const files = Array.from(event.dataTransfer?.files ?? []).filter((f) => f.type.startsWith("image/"));
        if (moved || !files.length) return false;
        event.preventDefault();
        void insertFiles(files, view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos);
        return true;
      },
    },
    onUpdate({ editor }) {
      const md = docToMarkdown(editor.getJSON() as Node);
      shown.current = md;
      handlers.current.onChange(md);
    },
  });

  useEffect(() => {
    editorRef.current = editor;
  }, [editor]);

  // A paste that filled the form, a picture uploaded to a slot, or code view edits.
  useEffect(() => {
    if (!editor || value === shown.current) return;
    shown.current = value;
    editor.commands.setContent(markdownToHtml(value), { emitUpdate: false });
  }, [editor, value]);

  useEffect(() => {
    if (!full) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, [full]);

  const counts = useEditorState({
    editor,
    selector: ({ editor }) => {
      const text = editor?.state.doc.textBetween(0, editor.state.doc.content.size, " ", " ").trim() ?? "";
      return { words: text ? text.split(/\s+/).length : 0, chars: text.length };
    },
  });

  if (!editor) return <div className="min-h-[28rem] rounded-2xl border border-edge p-5 text-muted">Loading editor…</div>;

  return (
    <div
      className={
        full
          ? "fixed inset-0 z-50 flex flex-col overflow-y-auto bg-surface"
          : "flex max-h-[80vh] flex-col overflow-y-auto rounded-2xl border border-edge bg-surface"
      }
    >
      <Toolbar editor={editor} mode={mode} setMode={setMode} full={full} setFull={setFull} insertFiles={insertFiles} />
      <div className="mx-auto w-full max-w-[46rem] flex-1">
        {mode === "visual" && <EditorContent editor={editor} />}
        {mode === "code" && (
          <textarea
            aria-label="Article source (Markdown and HTML)"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onPaste={(e) => {
              const text = e.clipboardData.getData("text");
              if (!looksLikeArticlePaste(text)) return;
              e.preventDefault();
              onArticlePaste(text);
            }}
            rows={26}
            className="block w-full resize-y bg-surface p-5 font-mono text-sm leading-relaxed outline-none"
          />
        )}
        {mode === "preview" && (
          <div className="min-h-[28rem] p-5">
            {value.trim() ? <Markdown>{slotsForPreview(value)}</Markdown> : <p className="text-muted">Nothing to preview yet.</p>}
          </div>
        )}
      </div>
      <p className="sticky bottom-0 border-t border-line bg-sunken px-4 py-1.5 text-xs text-muted">
        {counts?.words ?? 0} words · {counts?.chars ?? 0} characters
      </p>
    </div>
  );
}
