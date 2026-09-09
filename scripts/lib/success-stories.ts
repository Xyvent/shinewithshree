import esbuild from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

export type StorySection = {
  title: string;
  kicker?: string;
  paragraphs: string[];
  bullets?: string[];
  paragraphsAfterBullets?: string[];
};

export type SuccessStorySeo = {
  slug: string;
  title: string;
  subtitle: string;
  tag: string;
  sections: StorySection[];
};

let cachedStories: SuccessStorySeo[] | null = null;

export async function loadSuccessStories(root: string): Promise<SuccessStorySeo[]> {
  if (cachedStories) return cachedStories;

  const cacheDir = path.join(root, ".cache");
  fs.mkdirSync(cacheDir, { recursive: true });
  const outfile = path.join(cacheDir, "success-stories-seo.mjs");

  await esbuild.build({
    entryPoints: [path.join(root, "src/data/successStories.ts")],
    bundle: true,
    outfile,
    format: "esm",
    platform: "node",
    loader: { ".png": "empty" },
  });

  const mod = await import(pathToFileURL(outfile).href);
  cachedStories = mod.successStories.map(
    ({ slug, title, subtitle, tag, sections }: SuccessStorySeo) => ({
      slug,
      title,
      subtitle,
      tag,
      sections,
    }),
  );

  return cachedStories;
}
