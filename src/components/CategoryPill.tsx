// The coloured topic label. Each category has its own colour (src/lib/categories.ts).
import Link from "next/link";
import { topicStyle } from "@/lib/categories";
import type { CategoryRef } from "@/lib/types";

export function CategoryPill({ category, link = true, className = "" }: { category: CategoryRef; link?: boolean; className?: string }) {
  const classes = `inline-block w-fit rounded-full px-3 py-1 text-sm font-medium text-foreground ${topicStyle(category.name).solid} ${className}`;
  return link ? (
    <Link href={`/category/${category.slug}`} className={`${classes} hover:brightness-95`}>
      {category.name}
    </Link>
  ) : (
    <span className={classes}>{category.name}</span>
  );
}
