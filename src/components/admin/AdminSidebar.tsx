"use client";
// Left navigation for the whole admin. Groups follow the job: write, grow, earn, run.
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookUser,
  FileText,
  FolderTree,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  Mail,
  Search,
  Settings,
  ShoppingBag,
  Telescope,
  type LucideIcon,
} from "lucide-react";

type Item = { href: string; label: string; icon: LucideIcon; exact?: boolean };
const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: "Write",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
      { href: "/admin/posts", label: "Posts", icon: FileText },
      { href: "/admin/categories", label: "Categories and tags", icon: FolderTree },
      { href: "/admin/media", label: "Media", icon: ImageIcon },
      { href: "/admin/authors", label: "Authors", icon: BookUser },
    ],
  },
  {
    title: "Grow",
    items: [
      { href: "/admin/research", label: "Research", icon: Telescope },
      { href: "/admin/seo", label: "SEO health", icon: BarChart3 },
      { href: "/admin/indexing", label: "Google indexing", icon: Search },
      { href: "/admin/newsletter", label: "Newsletter", icon: Mail },
    ],
  },
  {
    title: "Earn",
    items: [
      { href: "/admin/affiliate", label: "Affiliate products", icon: ShoppingBag },
      { href: "/admin/settings", label: "Ads and settings", icon: Settings },
    ],
  },
];

export function AdminSidebar({ signOutSlot }: { signOutSlot: React.ReactNode }) {
  const pathname = usePathname();
  const isActive = (i: Item) =>
    i.exact ? pathname === i.href : pathname === i.href || pathname.startsWith(`${i.href}/`);

  return (
    <aside className="border-b border-line bg-surface lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between gap-2 px-4 py-3 lg:block lg:py-5">
        <Link href="/admin" className="font-display text-xl font-medium">
          PawPath CMS
        </Link>
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-foreground lg:mt-1 lg:flex">
          <Globe className="h-3.5 w-3.5" aria-hidden /> View site
        </Link>
      </div>
      <nav aria-label="Admin" className="flex gap-4 overflow-x-auto px-3 pb-3 lg:block lg:space-y-5 lg:overflow-visible lg:pb-6">
        {GROUPS.map((g) => (
          <div key={g.title} className="flex shrink-0 items-center gap-1 lg:block">
            <p className="hidden px-2 pb-1 text-xs text-muted lg:block">{g.title}</p>
            {g.items.map((i) => {
              const Icon = i.icon;
              const active = isActive(i);
              return (
                <Link
                  key={i.href}
                  href={i.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-2.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm ${
                    active ? "bg-accent-soft font-medium text-accent" : "text-foreground/75 hover:bg-sunken"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden />
                  {i.label}
                </Link>
              );
            })}
          </div>
        ))}
        <div className="shrink-0 lg:px-2.5">{signOutSlot}</div>
      </nav>
    </aside>
  );
}
