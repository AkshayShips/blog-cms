// Shared body for the /dogs and /cats hub pages: intro, resources, then posts
// tagged with the species. Hub pages are the main entry points for each pet.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Suspense } from "react";
import { PostList } from "@/components/PostList";
import { getPostsByTag, getTagBySlug } from "@/lib/posts";

export function SpeciesHub({
  species,
  title,
  intro,
  bullets,
}: {
  species: "dogs" | "cats";
  title: string;
  intro: string;
  bullets: string[];
}) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/75">{intro}</p>

      <ul className="mt-6 grid max-w-3xl gap-2 sm:grid-cols-2">
        {bullets.map((b) => (
          <li key={b} className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-foreground/80">
            {b}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-accent">
        <Link href="/resources/toxic-foods" className="inline-flex items-center gap-1.5 hover:underline">
          Toxic foods checker <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/resources/emergency-signs" className="inline-flex items-center gap-1.5 hover:underline">
          Emergency signs <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <h2 className="mt-12 text-2xl font-extrabold tracking-tight">All {species === "dogs" ? "dog" : "cat"} guides</h2>
      <div className="mt-6">
        <Suspense fallback={<p className="text-foreground/50">Loading guides…</p>}>
          <HubPosts species={species} />
        </Suspense>
      </div>
    </main>
  );
}

async function HubPosts({ species }: { species: string }) {
  const tag = await getTagBySlug(species);
  const posts = tag ? await getPostsByTag(tag.id) : [];
  if (posts.length === 0) return <p className="text-foreground/60">Guides for this pet are on the way.</p>;
  return <PostList posts={posts} />;
}
