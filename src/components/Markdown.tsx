// Renders a post's markdown as HTML. Only the few HTML tags the editor writes
// (underline, highlight, text colour, centred text, new-tab links) get through
// the sanitiser below, so post content can't inject scripts or styles. remark-gfm adds tables, strikethrough and task lists.
// H2/H3 headings get ids so the article's table of contents can link to them.
import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema, type Options } from "rehype-sanitize";
import remarkGfm from "remark-gfm";

const attrs = defaultSchema.attributes ?? {};
const schema: Options = {
  ...defaultSchema,
  clobberPrefix: "",
  tagNames: [...(defaultSchema.tagNames ?? []), "u", "mark"],
  attributes: {
    ...attrs,
    a: [...(attrs.a ?? []).filter((x) => !(Array.isArray(x) && x[0] === "className")), "target", "rel"],
    p: [["className", "ta-center", "ta-right"]],
    span: [["className", "tc-forest", "tc-sage", "tc-muted", "tc-emergency"]],
  },
};

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** H2 headings from the markdown source, in order, ignoring fenced code. */
export function extractHeadings(md: string): { id: string; text: string }[] {
  const out: { id: string; text: string }[] = [];
  let fenced = false;
  for (const line of md.split("\n")) {
    if (line.trim().startsWith("```")) fenced = !fenced;
    if (fenced) continue;
    const m = /^##\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) {
      const text = m[1].replace(/<[^>]+>|\\(?=[*_`[\]\\#])|[*_`]/g, "");
      out.push({ id: slugify(text), text });
    }
  }
  return out;
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

export function Markdown({
  children,
  publishedSlugs,
}: {
  children: string;
  /** When given, links to /blog/<slug> pages that are not published yet show as plain text. */
  publishedSlugs?: string[];
}) {
  const live = publishedSlugs ? new Set(publishedSlugs) : null;
  return (
    <div className="post-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, [rehypeSanitize, schema]]}
        components={{
          h2: ({ children: c }) => <h2 id={slugify(textOf(c))}>{c}</h2>,
          h3: ({ children: c }) => <h3 id={slugify(textOf(c))}>{c}</h3>,
          // Affiliate links (/go/...) are marked sponsored, as Google requires.
          a: ({ href, children: c, target, rel }) =>
            live && href && /^\/blog\/[^/#?]+\/?$/.test(href) && !live.has(href.replace(/^\/blog\//, "").replace(/\/$/, "")) ? (
              // Planned article that is not live yet: no dead link until it is published.
              <span>{c}</span>
            ) : href?.startsWith("/go/") ? (
              <a href={href} rel="sponsored nofollow noopener" target="_blank">{c}</a>
            ) : (
              <a href={href} target={target} rel={rel}>{c}</a>
            ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
