// The editor's building blocks. Anything added here must also be handled in
// lib/editor/markdown.ts, or it would be lost when the post is saved.
import { Extension, Mark, Node, mergeAttributes } from "@tiptap/core";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import { TableKit } from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import { Placeholder } from "@tiptap/extensions";
import StarterKit from "@tiptap/starter-kit";

export const TEXT_COLORS = [
  { id: "forest", label: "Forest" },
  { id: "sage", label: "Green" },
  { id: "muted", label: "Grey" },
  { id: "emergency", label: "Red (warnings only)" },
];

const TextColor = Mark.create({
  name: "textColor",
  addAttributes() {
    return {
      color: {
        default: "forest",
        parseHTML: (el) => /tc-([a-z]+)/.exec(el.getAttribute("class") ?? "")?.[1],
        renderHTML: (a) => ({ class: `tc-${a.color}` }),
      },
    };
  },
  parseHTML: () => [{ tag: 'span[class^="tc-"]' }],
  renderHTML: ({ HTMLAttributes }) => ["span", HTMLAttributes, 0],
});

// A picture slot (hidden comment in the saved post), shown as a box while editing.
const Slot = Node.create({
  name: "slot",
  group: "block",
  atom: true,
  draggable: true,
  addAttributes() {
    return {
      raw: {
        default: "",
        parseHTML: (el) => decodeURIComponent(el.getAttribute("data-slot") ?? ""),
        renderHTML: (a) => ({ "data-slot": encodeURIComponent(a.raw) }),
      },
    };
  },
  parseHTML: () => [{ tag: "div[data-slot]" }],
  renderHTML({ node, HTMLAttributes }) {
    const raw = String(node.attrs.raw);
    const id = /IMAGE\s+([^|]+?)\s*\|/i.exec(raw)?.[1];
    const alt = /\|\s*alt:\s*([^|]*?)\s*(?:\||-->)/i.exec(raw)?.[1];
    const label = id
      ? `Picture goes here: ${id}${alt ? ` (${alt})` : ""}. Upload it in the Pictures box below.`
      : "Hidden note (readers do not see this)";
    return ["div", mergeAttributes(HTMLAttributes, { class: "editor-slot" }), label];
  },
});

// Extra link settings: open in a new tab, and nofollow.
const LinkExtras = Extension.create({
  name: "linkExtras",
  addGlobalAttributes() {
    return [
      {
        types: ["link"],
        attributes: {
          newTab: {
            default: false,
            parseHTML: (el) => el.getAttribute("target") === "_blank",
            renderHTML: () => ({}),
          },
          nofollow: {
            default: false,
            parseHTML: (el) => /nofollow/.test(el.getAttribute("rel") ?? ""),
            renderHTML: () => ({}),
          },
        },
      },
    ];
  },
});

// Centred and right-aligned text is saved as a class, not an inline style.
const CenteredText = TextAlign.extend({
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          textAlign: {
            default: null,
            parseHTML: (el) => /ta-(center|right)/.exec(el.getAttribute("class") ?? "")?.[1] ?? null,
            renderHTML: (a) => (a.textAlign ? { class: `ta-${a.textAlign}` } : {}),
          },
        },
      },
    ];
  },
});

export function editorExtensions(placeholder: string) {
  return [
    StarterKit.configure({
      heading: { levels: [1, 2, 3, 4] },
      link: {
        openOnClick: false,
        autolink: false,
        linkOnPaste: true,
        HTMLAttributes: { target: null, rel: null },
      },
    }),
    Image.configure({ inline: true }),
    TableKit.configure({ table: { resizable: false } }),
    TaskList,
    TaskItem.configure({ nested: true }),
    Highlight,
    Subscript,
    Superscript,
    TextColor,
    CenteredText.configure({ types: ["paragraph"], alignments: ["left", "center", "right"] }),
    Placeholder.configure({ placeholder }),
    Slot,
    LinkExtras,
  ];
}

