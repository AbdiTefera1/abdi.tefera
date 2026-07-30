"use client";

import Link from "next/link";
import { usePortfolio } from "@/lib/context";
import { BlogList } from "@/components/blog/BlogList";
import { CATEGORIES } from "@/lib/data";

export default function BlogPage() {
  const { data } = usePortfolio();

  return (
    <div className="min-h-screen bg-bgbase text-slate-300">
      {/* Grid bg removed */}

      {/* Hero Header */}
      <div className="relative overflow-hidden" style={{ background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)" }}>
        {/* Glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: -80, left: "50%", transform: "translateX(-50%)",
            width: 700, height: 400,
            background: "radial-gradient(ellipse, rgba(198,1,23,0.07) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />

        <div className="relative max-w-5xl mx-auto px-6 pt-8 pb-12">
          {/* Top nav */}
          <div className="flex items-center justify-between mb-12">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors no-underline"
            >
              <span className="text-primary">←</span> Portfolio
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-dot" />
              <span className="text-[11px] text-slate-600 uppercase tracking-[0.2em]">Thoughts & Notes</span>
            </div>
          </div>

          {/* Heading */}
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.25em] text-primary mb-4">Blog / Writing</p>
            <h1 className="font-display text-blog-hero leading-[1.05] text-slate-900" style={{ letterSpacing: "-0.02em" }}>
              Thoughts at the<br />
              <em className="italic text-primary">intersection</em>
            </h1>
            <p className="mt-4 text-sm text-slate-500 max-w-xl leading-relaxed">
              Tech, science, engineering, philosophy, and art — dispatches from a mind that refuses to specialize.
            </p>
          </div>

          {/* Category stats */}
          <div className="flex gap-5 mt-7 flex-wrap">
            {(Object.entries(CATEGORIES)).map(([cat, cfg]) => (
              <div key={cat} className="flex items-center gap-1.5">
                <span style={{ color: cfg.color, fontSize: 14 }}>{cfg.icon}</span>
                <span className="text-xs text-slate-600">
                  {data.posts.filter((p) => p.category === cat).length} {cat}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Post list */}
      <div className="relative max-w-5xl mx-auto px-6 pb-20">
        <BlogList posts={data.posts} />
      </div>
    </div>
  );
}
