import Link from "next/link";
import { BlogPost } from "@/types";
import { CATEGORIES } from "@/lib/data";
import { CategoryBadge } from "@/components/ui";

export function PostReader({ post }: { post: BlogPost }) {
  const cfg = CATEGORIES[post.category];

  return (
    <div className="relative max-w-2xl mx-auto px-6 pt-10 pb-24">
      {/* top glow line */}
      <div className="fixed top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${cfg.color}60, transparent)` }} />

      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-10 no-underline"
      >
        <span style={{ color: cfg.color }}>←</span> Back to Blog
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <CategoryBadge cat={post.category} />
        <span className="text-xs text-slate-600">{post.date} · {post.readTime} read</span>
      </div>

      <h1
        className="font-display text-4xl md:text-5xl text-white leading-tight mb-6"
        style={{ letterSpacing: "-0.02em" }}
      >
        {post.title}
      </h1>

      <p className="text-base leading-relaxed text-slate-500 italic mb-8 pb-8 border-b border-slate-800">
        {post.excerpt}
      </p>

      <div className="flex flex-col gap-5">
        {post.body.split("\n\n").map((para, i) => (
          <p key={i} className="text-[15px] leading-[1.9] text-slate-300">{para}</p>
        ))}
      </div>

      {/* Tags */}
      <div className="mt-12 pt-8 border-t border-slate-800">
        <p className="text-[11px] text-slate-600 uppercase tracking-widest mb-3">Topics</p>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}30` }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Author */}
      <div className="mt-10 flex items-center gap-3 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center font-bold font-display text-emerald-400 shrink-0"
          style={{ background: "rgba(99,211,180,0.1)", border: "1px solid rgba(99,211,180,0.2)" }}
        >
          AT
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Abdi Tefera</p>
          <p className="text-xs text-slate-500">Software Engineer · Addis Ababa, Ethiopia</p>
        </div>
      </div>
    </div>
  );
}
