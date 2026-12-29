"use client";
import { useEditorState, type Editor } from "@tiptap/react";
import {
  AlignCenter, AlignLeft, AlignRight, Bold, Code, Code2, Eye, Highlighter, ImagePlus, IndentDecrease,
  IndentIncrease, Italic, Link2, Link2Off, List, ListChecks, ListOrdered, Maximize2, Minimize2, Minus, Omega,
  PencilLine, Quote, Redo2, RemoveFormatting, Search, SquareCode, Strikethrough, Subscript, Superscript, Table,
  Underline, Undo2, WrapText,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import type { EditorMode } from "./RichEditor";
import { TEXT_COLORS } from "./extensions";
import { FindPanel, ImagePanel, LinkPanel } from "./Panels";

type PanelName = "link" | "image" | "find" | "chars" | null;

const CHARS = ["—", "–", "…", "•", "°", "×", "÷", "±", "≤", "≥", "½", "¼", "¾", "→", "←", "✓", "✗", "©", "®", "™", "£", "€", "“", "”", "‘", "’"];

const selectClass = "h-9 rounded-lg border border-edge bg-surface px-2 text-sm";

function Btn({ label, onClick, active, disabled, children }: { label: string; onClick: () => void; active?: boolean; disabled?: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      // Keep the text selection while clicking a button.
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-1.5 disabled:opacity-35 ${active ? "bg-accent text-on-accent" : "hover:bg-surface"}`}
    >
      {children}
    </button>
  );
}

const Sep = () => <span aria-hidden="true" className="mx-1 h-6 w-px bg-line" />;

export function Toolbar({
  editor, mode, setMode, full, setFull, insertFiles,
}: {
  editor: Editor;
  mode: EditorMode;
  setMode: (m: EditorMode) => void;
  full: boolean;
  setFull: (f: boolean) => void;
  insertFiles: (files: File[]) => Promise<void>;
}) {
  const [panel, setPanel] = useState<PanelName>(null);
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      block: e.isActive("codeBlock") ? "code" : ([1, 2, 3, 4].find((l) => e.isActive("heading", { level: l }))?.toString() ?? "p"),
      bold: e.isActive("bold"), italic: e.isActive("italic"), underline: e.isActive("underline"), strike: e.isActive("strike"),
      code: e.isActive("code"), sup: e.isActive("superscript"), sub: e.isActive("subscript"), mark: e.isActive("highlight"),
      color: (e.getAttributes("textColor").color as string | undefined) ?? "",
      ul: e.isActive("bulletList"), ol: e.isActive("orderedList"), task: e.isActive("taskList"),
      quote: e.isActive("blockquote"), codeBlock: e.isActive("codeBlock"), link: e.isActive("link"),
      image: e.isActive("image"), table: e.isActive("table"),
      center: e.isActive({ textAlign: "center" }), right: e.isActive({ textAlign: "right" }),
      undo: e.can().undo(), redo: e.can().redo(),
      indent: e.can().sinkListItem("listItem") || e.can().sinkListItem("taskItem"),
      outdent: e.can().liftListItem("listItem") || e.can().liftListItem("taskItem"),
    }),
  });
  const run = () => editor.chain().focus();
  const toggle = (name: PanelName) => setPanel((p) => (p === name ? null : name));
  const item = () => (editor.isActive("taskList") ? "taskItem" : "listItem");
  const visual = mode === "visual";

  return (
    <div className="sticky top-0 z-10 border-b border-line bg-sunken">
      <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-2">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Editor view">
          {([["visual", "Visual", PencilLine], ["code", "Code", Code2], ["preview", "Preview", Eye]] as const).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              aria-pressed={mode === id}
              onClick={() => { setMode(id); setPanel(null); }}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium ${mode === id ? "bg-accent text-on-accent" : "hover:bg-surface"}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
        <Btn label={full ? "Exit full screen" : "Full screen"} onClick={() => setFull(!full)}>
          {full ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </Btn>
      </div>

      {visual && (
        <div className="flex items-center gap-0.5 overflow-x-auto p-2 sm:flex-wrap [&>*]:shrink-0 [&_svg]:h-4 [&_svg]:w-4" role="toolbar" aria-label="Formatting">
          <select
            aria-label="Text style"
            className={selectClass}
            value={s.block}
            onChange={(e) => {
              const v = e.target.value;
              if (v === "p") run().clearNodes().setParagraph().run();
              else if (v === "code") run().setCodeBlock().run();
              else run().setHeading({ level: Number(v) as 1 | 2 | 3 | 4 }).run();
            }}
          >
            <option value="p">Paragraph</option>
            <option value="1">Heading 1 (title only)</option>
            <option value="2">Heading 2</option>
            <option value="3">Heading 3</option>
            <option value="4">Heading 4</option>
            <option value="code">Code block</option>
          </select>
          <Sep />
          <Btn label="Bold (Ctrl+B)" active={s.bold} onClick={() => run().toggleBold().run()}><Bold /></Btn>
          <Btn label="Italic (Ctrl+I)" active={s.italic} onClick={() => run().toggleItalic().run()}><Italic /></Btn>
          <Btn label="Underline (Ctrl+U)" active={s.underline} onClick={() => run().toggleUnderline().run()}><Underline /></Btn>
          <Btn label="Strikethrough" active={s.strike} onClick={() => run().toggleStrike().run()}><Strikethrough /></Btn>
          <Btn label="Highlight" active={s.mark} onClick={() => run().toggleHighlight().run()}><Highlighter /></Btn>
          <Btn label="Superscript" active={s.sup} onClick={() => run().unsetSubscript().toggleSuperscript().run()}><Superscript /></Btn>
          <Btn label="Subscript" active={s.sub} onClick={() => run().unsetSuperscript().toggleSubscript().run()}><Subscript /></Btn>
          <Btn label="Inline code" active={s.code} onClick={() => run().toggleCode().run()}><Code /></Btn>
          <select
            aria-label="Text colour"
            className={selectClass}
            value={s.color}
            onChange={(e) => {
              if (e.target.value) run().setMark("textColor", { color: e.target.value }).run();
              else run().unsetMark("textColor").run();
            }}
          >
            <option value="">Text colour</option>
            {TEXT_COLORS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
          <Btn label="Clear formatting" onClick={() => run().unsetAllMarks().clearNodes().unsetTextAlign().run()}><RemoveFormatting /></Btn>
          <Sep />
          <Btn label="Bulleted list" active={s.ul} onClick={() => run().toggleBulletList().run()}><List /></Btn>
          <Btn label="Numbered list" active={s.ol} onClick={() => run().toggleOrderedList().run()}><ListOrdered /></Btn>
          <Btn label="Checklist" active={s.task} onClick={() => run().toggleTaskList().run()}><ListChecks /></Btn>
          <Btn label="Indent list item" disabled={!s.indent} onClick={() => run().sinkListItem(item()).run()}><IndentIncrease /></Btn>
          <Btn label="Outdent list item" disabled={!s.outdent} onClick={() => run().liftListItem(item()).run()}><IndentDecrease /></Btn>
          <Btn label="Quote" active={s.quote} onClick={() => run().toggleBlockquote().run()}><Quote /></Btn>
          <Btn label="Code block" active={s.codeBlock} onClick={() => run().toggleCodeBlock().run()}><SquareCode /></Btn>
          <Sep />
          <Btn label="Align left" active={!s.center && !s.right} onClick={() => run().unsetTextAlign().run()}><AlignLeft /></Btn>
          <Btn label="Align centre" active={s.center} onClick={() => run().setTextAlign("center").run()}><AlignCenter /></Btn>
          <Btn label="Align right" active={s.right} onClick={() => run().setTextAlign("right").run()}><AlignRight /></Btn>
          <Sep />
          <Btn label="Add or edit link" active={s.link || panel === "link"} onClick={() => toggle("link")}><Link2 /></Btn>
          <Btn label="Remove link" disabled={!s.link} onClick={() => run().extendMarkRange("link").unsetLink().run()}><Link2Off /></Btn>
          <Btn label="Picture" active={s.image || panel === "image"} onClick={() => toggle("image")}><ImagePlus /></Btn>
          <Btn label="Insert table" disabled={s.table} onClick={() => run().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}><Table /></Btn>
          <Btn label="Horizontal line" onClick={() => run().setHorizontalRule().run()}><Minus /></Btn>
          <Btn label="Line break (Shift+Enter)" onClick={() => run().setHardBreak().run()}><WrapText /></Btn>
          <Btn label="Special characters" active={panel === "chars"} onClick={() => toggle("chars")}><Omega /></Btn>
          <Sep />
          <Btn label="Find and replace" active={panel === "find"} onClick={() => toggle("find")}><Search /></Btn>
          <Btn label="Undo (Ctrl+Z)" disabled={!s.undo} onClick={() => run().undo().run()}><Undo2 /></Btn>
          <Btn label="Redo (Ctrl+Shift+Z)" disabled={!s.redo} onClick={() => run().redo().run()}><Redo2 /></Btn>
        </div>
      )}

      {visual && s.table && (
        <div className="flex items-center gap-1 overflow-x-auto border-t border-line px-2 py-1.5 text-sm sm:flex-wrap [&>*]:shrink-0">
          <span className="px-1 font-medium">Table:</span>
          {([
            ["Row above", () => run().addRowBefore().run()],
            ["Row below", () => run().addRowAfter().run()],
            ["Column left", () => run().addColumnBefore().run()],
            ["Column right", () => run().addColumnAfter().run()],
            ["Delete row", () => run().deleteRow().run()],
            ["Delete column", () => run().deleteColumn().run()],
            ["Delete table", () => run().deleteTable().run()],
          ] as const).map(([label, fn]) => (
            <Btn key={label} label={label} onClick={fn}><span className="px-1">{label}</span></Btn>
          ))}
        </div>
      )}

      {visual && panel === "link" && <LinkPanel editor={editor} close={() => setPanel(null)} />}
      {visual && (panel === "image" || s.image) && (
        <ImagePanel key={s.image ? String(editor.state.selection.from) : "new"} editor={editor} selected={s.image} insertFiles={insertFiles} close={() => setPanel(null)} />
      )}
      {visual && panel === "find" && <FindPanel editor={editor} />}
      {visual && panel === "chars" && (
        <div className="flex flex-wrap gap-1 border-t border-line p-2">
          {CHARS.map((c) => (
            <Btn key={c} label={`Insert ${c}`} onClick={() => run().insertContent(c).run()}>{c}</Btn>
          ))}
        </div>
      )}
    </div>
  );
}
