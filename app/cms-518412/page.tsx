"use client";

import { useState } from "react";
import Link from "next/link";
import { usePortfolio, ListSection } from "@/lib/context";
import { HeroEditor, ListEditor } from "@/components/cms/CMSEditors";

const CMS_SECTIONS = [
  { key: "hero",           label: "Hero / About" },
  { key: "skills",         label: "Skills" },
  { key: "experience",     label: "Experience" },
  { key: "projects",       label: "Projects" },
  { key: "education",      label: "Education" },
  { key: "certifications", label: "Certifications" },
  { key: "posts",          label: "✦ Blog Posts" },
] as const;

type SectionKey = typeof CMS_SECTIONS[number]["key"];

export default function CMSPage() {
  const { data, loading, error, reload, updateHero, createItem, updateItem, deleteItem } = usePortfolio();
  const [active, setActive] = useState<SectionKey>("hero");

  const listProps = (section: ListSection) => ({
    onUpdate: (id: number, payload: any) => updateItem(section, id, payload),
    onAdd:    (payload: any)             => createItem(section, payload),
    onDelete: (id: number)               => deleteItem(section, id),
  });

  return (
    <div className="bg-[#080a10] min-h-screen font-body flex h-screen overflow-hidden">

      {/* ── Sidebar ─────────────────────────────────────── */}
      <aside className="w-56 shrink-0 flex flex-col bg-[#0c0e18] border-r border-slate-800/60">
        <div className="p-5 border-b border-slate-800/60">
          <p className="text-[11px] text-slate-600 uppercase tracking-wider mb-1">Portfolio CMS</p>
          <p className="font-display font-bold text-emerald-400">Abdi Tefera</p>
          {loading && <p className="text-[10px] text-slate-600 mt-1 animate-pulse">Loading…</p>}
        </div>

        <nav className="flex-1 p-3 overflow-y-auto flex flex-col gap-1">
          {CMS_SECTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              className={[
                "w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all duration-150 cursor-pointer border-0",
                active === s.key
                  ? "bg-emerald-400/10 text-emerald-400 font-semibold border-l-[3px] border-emerald-400"
                  : "text-slate-500 hover:text-slate-300 border-l-[3px] border-transparent",
              ].join(" ")}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <div className="p-3 flex flex-col gap-2">
          <button
            onClick={reload}
            className="w-full text-center text-xs py-2 rounded-lg text-slate-500 bg-slate-800/40 border border-slate-700/40 hover:text-slate-300 transition-colors cursor-pointer border-0"
          >
            ↻ Refresh Data
          </button>
          <Link href="/blog" className="w-full text-center text-sm py-2 rounded-xl text-emerald-400 bg-emerald-400/6 border border-emerald-400/20 hover:bg-emerald-400/12 transition-colors no-underline font-semibold">
            ✦ View Blog
          </Link>
          <Link href="/" className="w-full text-center text-sm py-2.5 rounded-xl font-bold text-slate-950 no-underline hover:opacity-90 transition-opacity"
            style={{ background: "linear-gradient(135deg, #63d3b4, #3d8a77)" }}>
            ← Portfolio
          </Link>
        </div>
      </aside>

      {/* ── Main ────────────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto p-8 text-slate-300">
        <div className="max-w-2xl mx-auto">

          {error && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              ⚠ {error} —{" "}
              <button onClick={reload} className="underline cursor-pointer border-0 bg-transparent text-red-400">retry</button>
            </div>
          )}

          <h1 className="font-display text-2xl text-white mb-1">
            {CMS_SECTIONS.find((s) => s.key === active)?.label}
          </h1>
          <p className="text-sm text-slate-600 mb-6">Changes are saved directly to the SQLite database via API.</p>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">

            {/* ── Hero ──────────────────────────────────── */}
            {active === "hero" && (
              <HeroEditor data={data.hero} onSave={updateHero} />
            )}

            {/* ── Skills ────────────────────────────────── */}
            {active === "skills" && (
              <ListEditor
                items={data.skills}
                labelKey="category"
                fields={[
                  { key: "category", label: "Category" },
                  { key: "items",    label: "Items (comma-separated)" },
                  { key: "order",    label: "Order (number)", placeholder: "0" },
                ]}
                {...listProps("skills")}
              />
            )}

            {/* ── Experience ────────────────────────────── */}
            {active === "experience" && (
              <ListEditor
                items={data.experience}
                labelKey="role"
                fields={[
                  { key: "role",       label: "Role" },
                  { key: "company",    label: "Company" },
                  { key: "companyUrl", label: "Company URL", placeholder: "https://company.com" },
                  { key: "period",     label: "Period" },
                  { key: "desc",       label: "Description", multi: true },
                ]}
                {...listProps("experience")}
              />
            )}

            {/* ── Projects ──────────────────────────────── */}
            {active === "projects" && (
              <ListEditor
                items={data.projects}
                labelKey="name"
                fields={[
                  { key: "name",      label: "Project Name" },
                  { key: "tech",      label: "Technologies (comma-separated)" },
                  { key: "desc",      label: "Description", multi: true },
                  { key: "githubUrl", label: "GitHub URL",   placeholder: "https://github.com/you/repo" },
                  { key: "liveUrl",   label: "Live Demo URL", placeholder: "https://yourproject.vercel.app" },
                ]}
                {...listProps("projects")}
              />
            )}

            {/* ── Education ─────────────────────────────── */}
            {active === "education" && (
              <ListEditor
                items={data.education}
                labelKey="degree"
                fields={[
                  { key: "degree",    label: "Degree" },
                  { key: "school",    label: "School" },
                  { key: "schoolUrl", label: "School URL", placeholder: "https://school.edu" },
                  { key: "period",    label: "Period" },
                  { key: "detail",    label: "Details", multi: true },
                ]}
                {...listProps("education")}
              />
            )}

            {/* ── Certifications ────────────────────────── */}
            {active === "certifications" && (
              <ListEditor
                items={data.certifications}
                labelKey="title"
                fields={[
                  { key: "title",         label: "Title" },
                  { key: "org",           label: "Organization" },
                  { key: "year",          label: "Year" },
                  { key: "credentialUrl", label: "Credential URL", placeholder: "https://credential.com" },
                ]}
                {...listProps("certifications")}
              />
            )}

            {/* ── Blog Posts ────────────────────────────── */}
            {active === "posts" && (
              <ListEditor
                items={data.posts}
                labelKey="title"
                fields={[
                  { key: "title",    label: "Title" },
                  { key: "category", label: "Category", select: true },
                  { key: "excerpt",  label: "Excerpt / Summary", multi: true, rows: 3 },
                  { key: "date",     label: "Date (e.g. Mar 2025)" },
                  { key: "readTime", label: "Read Time (e.g. 5 min)" },
                  { key: "tags",     label: "Tags (comma-separated)" },
                  { key: "body",     label: "Body (blank line = new paragraph)", multi: true, rows: 12, large: true },
                ]}
                {...listProps("posts")}
              />
            )}

          </div>

          {/* API reference */}
          <div className="mt-6 p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <p className="text-[11px] text-slate-600 uppercase tracking-widest mb-3 font-semibold">REST API Endpoints</p>
            <div className="flex flex-col gap-1">
              {[
                "GET  /api/hero",
                "PUT  /api/hero",
                "GET  /api/skills",
                "POST /api/skills",
                "PUT  /api/skills/:id",
                "DELETE /api/skills/:id",
                "GET  /api/experience",
                "POST /api/experience",
                "GET  /api/projects",
                "POST /api/projects",
                "GET  /api/education",
                "GET  /api/certifications",
                "GET  /api/posts",
                "POST /api/posts",
                "GET  /api/posts/:id",
                "PUT  /api/posts/:id",
                "DELETE /api/posts/:id",
              ].map((ep) => (
                <code key={ep} className="text-[11px] text-emerald-400/70 font-mono">{ep}</code>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
