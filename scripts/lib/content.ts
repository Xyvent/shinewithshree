import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ContentPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tag: string;
  heroImage?: string;
  body: string;
};

export type WritingKind = "insight" | "perspective";

export type WritingPost = ContentPost & { kind: WritingKind };

export function loadCollection(root: string, relativeDir: string): ContentPost[] {
  const dir = path.join(root, relativeDir);
  if (!fs.existsSync(dir)) return [];

  const posts: ContentPost[] = [];

  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".md")) continue;

    const raw = fs.readFileSync(path.join(dir, file), "utf-8");
    const { data, content } = matter(raw);

    if (data.draft === true) continue;

    posts.push({
      slug: file.replace(/\.md$/, ""),
      title: String(data.title ?? "Untitled"),
      description: String(data.description ?? ""),
      date:
        data.date instanceof Date
          ? data.date.toISOString()
          : String(data.date ?? new Date().toISOString()),
      tag: String(data.tag ?? ""),
      heroImage: data.heroImage ? String(data.heroImage) : undefined,
      body: content.trim(),
    });
  }

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function loadPublishedContent(root: string) {
  const insights = loadCollection(root, "content/insights");
  const perspectives = loadCollection(root, "content/perspectives");
  return { insights, perspectives };
}

export function getAllWritingPosts(insights: ContentPost[], perspectives: ContentPost[]): WritingPost[] {
  return [
    ...insights.map((item) => ({ ...item, kind: "insight" as const })),
    ...perspectives.map((item) => ({ ...item, kind: "perspective" as const })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
