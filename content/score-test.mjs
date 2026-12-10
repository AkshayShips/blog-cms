import fs from "node:fs";
import { scorePost } from "../src/lib/seo/score.ts";
const meta = JSON.parse(fs.readFileSync("content/meta.json","utf8"));
for (const m of meta) {
  const content = fs.readFileSync(`content/${m.file}.md`,"utf8");
  const r = scorePost({title:m.title,slug:m.slug,content,excerpt:m.excerpt,seoTitle:"",seoDescription:m.desc,focusKeyword:m.focus,coverImageUrl:"/covers/"+m.slug,coverImageAlt:m.alt,categoryName:m.category,tags:m.tags,reviewedBy:"",siteHost:"example.com"});
  console.log(m.slug, r.score, r.grade, `words=${r.stats.words} title=${m.title.length} desc=${m.desc.length} avgSent=${r.stats.avgSentence.toFixed(1)}`);
  for (const c of r.plan) console.log("   -", c.label, `(${c.earned}/${c.max})`, c.detail);
}
