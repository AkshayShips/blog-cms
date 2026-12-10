// A rough preview of how the post may look in Google results. Google decides
// the real snippet, so treat this as a guide.
import { SITE_NAME } from "@/lib/site";

function clip(s: string, n: number): string {
  return s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s;
}

export function SerpPreview({
  title,
  description,
  slug,
  origin,
}: {
  title: string;
  description: string;
  slug: string;
  origin: string;
}) {
  const host = origin.replace(/^https?:\/\//, "");
  return (
    <div className="rounded-lg border border-foreground/10 bg-white p-4 text-left dark:bg-[#202124]">
      <p className="text-xs text-[#4d5156] dark:text-[#bdc1c6]">
        {SITE_NAME} <span className="opacity-70">· {host} › blog › {slug || "your-slug"}</span>
      </p>
      <p className="mt-1 text-xl leading-snug text-[#1a0dab] dark:text-[#8ab4f8]">
        {clip(title || "Your SEO title appears here", 60)}
      </p>
      <p className="mt-1 text-sm leading-snug text-[#4d5156] dark:text-[#bdc1c6]">
        {clip(description || "Your meta description appears here. Write 120 to 160 characters that answer the question and make people want to read on.", 160)}
      </p>
    </div>
  );
}
