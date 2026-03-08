"use client";

import { useState } from "react";
import Link from "next/link";
import { BlogPost, BlogCategory } from "@/types";
import { CATEGORIES } from "@/lib/data";
import { CategoryBadge, Tag } from "@/components/ui";

const ALL_CATS: ("All" | BlogCategory)[] = ["All", "Tech", "Science", "Engineering", "Artistic", "Philosophy"];

export function BlogList({ posts }: { posts: BlogPost[] }) {
  const [filter, setFilter] = useState<"All" | BlogCategory>("All");
  const [search, setSearch]   = useState("");

  const filtered = posts.filter((p) => {
    const matchCat = filter === "All" || p.category === filter;
    const q = search.toLowerCase();
    return matchCat && (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));
  });

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center mb-10">
        <div className="flex flex-wrap gap-2">
          {ALL_CATS.map((c) => {
            const cfg = c !== "All" ? CATEGORIES[c] : null;
            const active = filter === c;
            return (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={[
                  "text-xs px-3.5 py-1.5 rounded-full font-medium border transition-all duration-200 cursor-pointer",
                  active
                    ? "border-current"
                    : "border-transparent bg-white/4 text-slate-500 hover:text-slate-300",
                ].join(" ")}
                style={active && cfg ? { color: cfg.color, background: cfg.bg, borderColor: `${cfg.color}40` }
                  : active ? { color: "#63d3b4", background: "rgba(99,211,180,0.12)", borderColor: "rgba(99,211,180,0.4)" }
                  : undefined}
              >
                {cfg ? `${cfg.icon} ` : ""}{c}
              </button>
            );
          })}
        </div>
        <div className="relative ml-auto">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts…"
            className="text-sm px-4 py-1.5 pr-8 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 placeholder-slate-600 w-48 focus:outline-none focus:border-emerald-400/50"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 text-sm">⌕</span>
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-slate-600">No posts found.</div>
      )}

      {/* Featured */}
      {featured && (
        <Link href={`/blog/${featured.id}`} className="no-underline block mb-6">
          <div
            className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-current transition-all duration-200 cursor-pointer"
            style={{ "--hover-color": CATEGORIES[featured.category].color } as React.CSSProperties}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = CATEGORIES[featured.category].color + "30"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = ""; }}
          >
            <div className="h-[3px]" style={{ background: `linear-gradient(90deg, ${CATEGORIES[featured.category].color}, transparent)` }} />
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <CategoryBadge cat={featured.category} />
                <span className="text-[11px] text-slate-600 font-bold uppercase tracking-wider">Featured</span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl text-slate-100 leading-snug mb-3 max-w-2xl">
                {featured.title}
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed mb-5 max-w-xl">{featured.excerpt}</p>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex flex-wrap">{featured.tags.map((t) => <Tag key={t} cat={featured.category}>{t}</Tag>)}</div>
                <div className="flex items-center gap-2 text-xs text-slate-600 shrink-0">
                  <span>{featured.date}</span>
                  <span>·</span>
                  <span>{featured.readTime} read</span>
                  <span className="text-base" style={{ color: CATEGORIES[featured.category].color }}>→</span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rest.map((post) => {
            const cfg = CATEGORIES[post.category];
            return (
              <Link key={post.id} href={`/blog/${post.id}`} className="no-underline">
                <div
                  className="flex rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 h-full transition-all duration-200"
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.borderColor = cfg.color + "30"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.borderColor = ""; }}
                >
                  <div className="w-[3px] shrink-0" style={{ background: `linear-gradient(180deg, ${cfg.color}, transparent)` }} />
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <CategoryBadge cat={post.category} small />
                      <span className="text-xs text-slate-600 ml-auto">{post.readTime}</span>
                    </div>
                    <h3 className="font-display text-[15px] text-slate-200 leading-snug mb-2 flex-1">{post.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-3">{post.excerpt}</p>
                    <div className="flex justify-between items-center mt-auto">
                      <span className="text-xs text-slate-600">{post.date}</span>
                      <span className="text-sm" style={{ color: cfg.color }}>Read →</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
