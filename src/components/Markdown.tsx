// Renders a post's markdown as HTML. Raw HTML inside the markdown is NOT
// rendered (react-markdown's safe default), so post content can't inject
// scripts. remark-gfm adds tables, strikethrough and task lists.
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function Markdown({ children }: { children: string }) {
  return (
    <div className="post-content">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}
