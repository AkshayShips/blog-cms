// Converts between the stored article (Markdown) and the visual editor.
// Posts stay Markdown in the database, so the SEO scorer, table of contents and
// picture slots keep working. Formatting that Markdown cannot express (underline,
// highlight, text colour, centred text) is saved as a few safe HTML tags, which
// components/Markdown.tsx allows through a strict sanitiser.
import { Marked } from "marked";

/* ---------- Markdown -> editor HTML ---------- */

const marked = new Marked({
  gfm: true,
  breaks: false,
  renderer: {
    list(token) {
      const isTask = token.items.some((i) => i.task);
      const items = token.items
        .map((item) => {
          const body = this.parser.parse(item.tokens.filter((t) => t.type !== "checkbox"));
          return isTask
            ? `<li data-type="taskItem" data-checked="${item.checked ? "true" : "false"}">${body}</li>`
            : `<li>${body}</li>`;
        })
        .join("");
      if (isTask) return `<ul data-type="taskList">${items}</ul>`;
      if (!token.ordered) return `<ul>${items}</ul>`;
      const start = token.start !== 1 && token.start !== "" ? ` start="${token.start}"` : "";
      return `<ol${start}>${items}</ol>`;
    },
    checkbox: () => "",
  },
});

export function markdownToHtml(md: string): string {
  // Hidden comment lines (picture slots) become visible blocks in the editor.
  const prepared = md.replace(
    /^[ \t]*(<!--[^\n]*?-->)[ \t]*$/gm,
    (_w, c: string) => `\n<div data-slot="${encodeURIComponent(c)}"></div>\n`,
  );
  return marked.parse(prepared, { async: false }) as string;
}

/* ---------- Editor document -> Markdown ---------- */

export type Mark = { type: string; attrs?: Record<string, unknown> };
export type Node = {
  type: string;
  attrs?: Record<string, unknown>;
  content?: Node[];
  text?: string;
  marks?: Mark[];
};

const str = (v: unknown) => (typeof v === "string" ? v : "");
const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const same = (a: Mark, b: Mark) => a.type === b.type && JSON.stringify(a.attrs ?? {}) === JSON.stringify(b.attrs ?? {});

function escMd(s: string): string {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/([*`])/g, "\\$1")
    .replace(/(?<![A-Za-z0-9])_|_(?![A-Za-z0-9])/g, "\\_")
    .replace(/~~/g, "\\~\\~")
    .replace(/\[(?=[^\]]*\][([])/g, "\\[")
    .replace(/<(?=[A-Za-z!/])/g, "&lt;")
    .replace(/&(?=#?\w+;)(?!lt;)/g, "&amp;");
}

/** Stop a paragraph line from being read as a heading, list or quote. */
function escLineStart(s: string): string {
  return s.replace(/^(\s*)(#{1,6}(?=\s|$)|>|[-+](?=\s|$)|-{3,}|={3,}|\|)/gm, "$1\\$2").replace(/^(\s*\d+)([.)])(?=\s|$)/gm, "$1\\$2");
}

const HTML_TAG: Record<string, string> = { bold: "strong", italic: "em", strike: "del" };
const DELIM: Record<string, string> = { bold: "**", italic: "*", strike: "~~" };

function wrap(mark: Mark, inner: string, html: boolean, before: string, after: string): string {
  const a = mark.attrs ?? {};
  switch (mark.type) {
    case "bold":
    case "italic":
    case "strike": {
      // Markdown delimiters fail when punctuation touches a letter; use tags there.
      const unsafe =
        (/^[^\p{L}\p{N}\s]/u.test(inner) && /[\p{L}\p{N}]$/u.test(before)) ||
        (/[^\p{L}\p{N}\s]$/u.test(inner) && /^[\p{L}\p{N}]/u.test(after));
      const t = HTML_TAG[mark.type];
      return html || unsafe ? `<${t}>${inner}</${t}>` : `${DELIM[mark.type]}${inner}${DELIM[mark.type]}`;
    }
    case "underline":
      return `<u>${inner}</u>`;
    case "superscript":
      return `<sup>${inner}</sup>`;
    case "subscript":
      return `<sub>${inner}</sub>`;
    case "highlight":
      return `<mark>${inner}</mark>`;
    case "textColor":
      return `<span class="tc-${str(a.color)}">${inner}</span>`;
    case "link": {
      const href = str(a.href);
      if (a.newTab || a.nofollow) {
        const rel = [a.nofollow ? "nofollow" : "", "noopener"].filter(Boolean).join(" ");
        return `<a href="${escHtml(href)}"${a.newTab ? ' target="_blank"' : ""} rel="${rel}">${inner}</a>`;
      }
      if (html) return `<a href="${escHtml(href)}">${inner}</a>`;
      const title = str(a.title);
      return `[${inner}](${href.replace(/ /g, "%20").replace(/\(/g, "%28").replace(/\)/g, "%29")}${title ? ` "${title.replace(/"/g, '\\"')}"` : ""})`;
    }
    default:
      return inner;
  }
}

function leaf(n: Node, html: boolean): string {
  if (n.type === "hardBreak") return html ? "<br>" : "\\\n";
  if (n.type === "image") {
    const src = str(n.attrs?.src);
    const alt = str(n.attrs?.alt);
    const title = str(n.attrs?.title);
    if (html) return `<img src="${escHtml(src)}" alt="${escHtml(alt)}">`;
    return `![${alt.replace(/[[\]]/g, " ")}](${src}${title ? ` "${title.replace(/"/g, "'")}"` : ""})`;
  }
  const text = n.text ?? "";
  if (n.marks?.some((m) => m.type === "code")) {
    if (html) return `<code>${escHtml(text)}</code>`;
    const fence = text.includes("`") ? "``" : "`";
    const pad = text.startsWith("`") || text.endsWith("`") ? " " : "";
    return `${fence}${pad}${text}${pad}${fence}`;
  }
  return html ? escHtml(text) : escMd(text);
}

function inline(nodes: Node[], html: boolean, prevChar = "", nextChar = ""): string {
  let out = "";
  let i = 0;
  const marksOf = (n: Node) => (n.marks ?? []).filter((m) => m.type !== "code");
  while (i < nodes.length) {
    const marks = marksOf(nodes[i]);
    if (!marks.length) {
      out += leaf(nodes[i], html);
      i++;
      continue;
    }
    // Open the mark that covers the longest run first, so tags nest cleanly.
    let best = marks[0];
    let end = i;
    for (const m of marks) {
      let j = i;
      while (j < nodes.length && marksOf(nodes[j]).some((x) => same(x, m))) j++;
      if (j > end || (j === end && m.type === "link")) {
        best = m;
        end = j;
      }
    }
    const run = nodes.slice(i, end).map((n) => ({ ...n, marks: (n.marks ?? []).filter((x) => !same(x, best)) }));
    let lead = "";
    let trail = "";
    const first = run[0];
    if (first.text !== undefined) {
      lead = /^\s*/.exec(first.text)![0];
      run[0] = { ...first, text: first.text.slice(lead.length) };
    }
    const last = run[run.length - 1];
    if (last.text !== undefined) {
      trail = /\s*$/.exec(last.text)![0];
      run[run.length - 1] = { ...last, text: last.text.slice(0, last.text.length - trail.length) };
    }
    const kept = run.filter((n) => n.text !== "");
    const before = lead || out.slice(-1) || prevChar;
    const after = trail || (nodes[end]?.text ?? "").charAt(0) || nextChar;
    const inner = inline(kept, html, "*", "*");
    out += lead + (inner ? wrap(best, inner, html, before, after) : "") + trail;
    i = end;
  }
  return out;
}

const indent = (s: string, pad: string) => s.split("\n").map((l) => (l ? pad + l : l)).join("\n");

function list(node: Node): string {
  const items = node.content ?? [];
  const tight = items.every((it) => (it.content ?? []).filter((c) => c.type === "paragraph").length <= 1);
  let n = Number(node.attrs?.start ?? 1);
  return items
    .map((it) => {
      const marker =
        node.type === "orderedList" ? `${n++}. ` : node.type === "taskList" ? `- [${it.attrs?.checked ? "x" : " "}] ` : "- ";
      const body = blocks(it.content ?? [], tight);
      const pad = " ".repeat(node.type === "taskList" ? 2 : marker.length);
      return marker + indent(body, pad).slice(pad.length);
    })
    .join(tight ? "\n" : "\n\n");
}

function table(node: Node): string {
  const rows = (node.content ?? []).map((row) =>
    (row.content ?? []).map((cell) =>
      (cell.content ?? [])
        .map((p) => inline(p.content ?? [], false))
        .join("<br>")
        .replace(/\\\n/g, "<br>")
        .replace(/\|/g, "\\|")
        .trim(),
    ),
  );
  if (!rows.length) return "";
  const line = (cells: string[]) => `| ${cells.join(" | ")} |`;
  return [line(rows[0]), line(rows[0].map(() => "---")), ...rows.slice(1).map(line)].join("\n");
}

function block(node: Node): string {
  const content = node.content ?? [];
  switch (node.type) {
    case "paragraph": {
      const align = str(node.attrs?.textAlign);
      if (!content.length) return "";
      if (align === "center" || align === "right") return `<p class="ta-${align}">${inline(content, true)}</p>`;
      return escLineStart(inline(content, false));
    }
    case "heading": {
      const text = inline(content, false).replace(/\\\n/g, " ");
      return text ? `${"#".repeat(Number(node.attrs?.level ?? 2))} ${text.replace(/#+$/, "\\$&")}` : "";
    }
    case "bulletList":
    case "orderedList":
    case "taskList":
      return list(node);
    case "blockquote":
      return blocks(content)
        .split("\n")
        .map((l) => (l ? `> ${l}` : ">"))
        .join("\n");
    case "codeBlock": {
      const code = content.map((c) => c.text ?? "").join("");
      const fence = code.includes("```") ? "~~~~" : "```";
      return `${fence}${str(node.attrs?.language)}\n${code}\n${fence}`;
    }
    case "horizontalRule":
      return "---";
    case "table":
      return table(node);
    case "slot":
      return str(node.attrs?.raw);
    default:
      return inline([node], false);
  }
}

function blocks(nodes: Node[], tight = false): string {
  return nodes
    .map(block)
    .filter((s) => s !== "")
    .join(tight ? "\n" : "\n\n");
}

export function docToMarkdown(doc: Node): string {
  return blocks(doc.content ?? []);
}
