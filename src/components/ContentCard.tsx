import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { ContentPost } from "../data/content.generated";

type ContentCardProps = {
  post: ContentPost;
  basePath: "/insights" | "/perspectives";
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ContentCard({ post, basePath }: ContentCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <Link
        to={`${basePath}/${post.slug}`}
        className="group block rounded-[2rem] border border-line bg-white overflow-hidden hover:border-iris hover:border-iris transition-all h-full"
      >
        {post.heroImage ? (
          <div className="relative aspect-[16/10] w-full border-b border-line overflow-hidden bg-haze">
            <img
              src={post.heroImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="hidden" />
          </div>
        ) : null}

        <div className="p-8 flex flex-col gap-4 min-h-[12rem]">
          <div className="flex items-center justify-between gap-4">
            {post.tag ? (
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">{post.tag}</span>
            ) : (
              <span />
            )}
            <time className="text-[10px] font-bold uppercase tracking-widest text-muted">{formatDate(post.date)}</time>
          </div>

          <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink leading-snug group-hover:text-brand-accent transition-colors">
            {post.title}
          </h2>

          <div className="mt-auto flex items-start justify-between gap-4">
            <p className="text-muted text-sm md:text-base font-light leading-relaxed flex-1">{post.description}</p>
            <span className="shrink-0 p-3 rounded-full glass border-line text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-colors">
              <ArrowUpRight className="w-5 h-5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
