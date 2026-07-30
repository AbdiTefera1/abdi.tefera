"use client";

import { usePortfolio } from "@/lib/context";
import { SectionTitle, GlassCard, Tag, LinkBtn, Icons } from "@/components/ui";

// ── Skills ────────────────────────────────────────────────────
export function SkillsSection() {
  const { data } = usePortfolio();
  return (
    <section id="skills">
      <SectionTitle>Technical Skills</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {data.skills.map((s) => (
          <GlassCard key={s.id}>
            <p className="text-[11px] font-bold uppercase tracking-widest text-primary mb-2">{s.category}</p>
            <p className="text-sm text-slate-700">{s.items}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

// ── Experience ────────────────────────────────────────────────
export function ExperienceSection() {
  const { data } = usePortfolio();
  return (
    <section id="experience">
      <SectionTitle>Experience</SectionTitle>
      <div className="relative pl-5 flex flex-col gap-5 border-l-2 border-primary/20">
        {data.experience.map((e) => (
          <div key={e.id} className="relative">
            <div className="absolute -left-[27px] top-2.5 w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(198,1,23,0.5)]" />
            <GlassCard>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                <div>
                  <p className="font-semibold text-slate-900 text-[15px]">{e.role}</p>
                  {e.companyUrl ? (
                    <a
                      href={e.companyUrl} target="_blank" rel="noopener noreferrer"
                      className="text-sm text-primary inline-flex items-center gap-1 hover:underline no-underline"
                    >
                      {e.company} <Icons.External />
                    </a>
                  ) : (
                    <p className="text-sm text-primary">{e.company}</p>
                  )}
                </div>
                <span className="text-xs px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 shrink-0 h-fit">
                  {e.period}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{e.desc}</p>
            </GlassCard>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Projects ──────────────────────────────────────────────────
export function ProjectsSection() {
  const { data } = usePortfolio();
  return (
    <section id="projects">
      <SectionTitle>Projects</SectionTitle>
      <div className="flex flex-col gap-4">
        {data.projects.map((p) => (
          <GlassCard key={p.id} hover>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
              <h3 className="font-bold text-slate-900 text-[15px]">{p.name}</h3>
              <div className="flex flex-wrap shrink-0">
                {p.tech.split(",").map((t) => (
                  <Tag key={t}>{t.trim()}</Tag>
                ))}
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">{p.desc}</p>
            <div className="flex gap-2.5 flex-wrap">
              {p.githubUrl && (
                <LinkBtn href={p.githubUrl} variant="dark">
                  <Icons.GitHub /> Source Code
                </LinkBtn>
              )}
              {p.liveUrl && (
                <LinkBtn href={p.liveUrl} variant="ghost">
                  <Icons.External /> Live Demo
                </LinkBtn>
              )}
              {!p.githubUrl && !p.liveUrl && (
                <span className="text-xs text-slate-400 italic">No links — add via CMS</span>
              )}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

// ── Education ─────────────────────────────────────────────────
export function EducationSection() {
  const { data } = usePortfolio();
  return (
    <section id="education">
      <SectionTitle>Education</SectionTitle>
      <div className="flex flex-col gap-4">
        {data.education.map((e) => (
          <GlassCard key={e.id}>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
              <div>
                <p className="font-semibold text-slate-900 text-[15px]">{e.degree}</p>
                {e.schoolUrl ? (
                  <a
                    href={e.schoolUrl} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-primary inline-flex items-center gap-1 hover:underline no-underline"
                  >
                    {e.school} <Icons.External />
                  </a>
                ) : (
                  <p className="text-sm text-primary">{e.school}</p>
                )}
              </div>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 shrink-0 h-fit">
                {e.period}
              </span>
            </div>
            <p className="text-sm text-slate-600">{e.detail}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

// ── Certifications ────────────────────────────────────────────
export function CertificationsSection() {
  const { data } = usePortfolio();
  return (
    <section id="certifications">
      <SectionTitle>Certifications & Achievements</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {data.certifications.map((c) => (
          <GlassCard key={c.id} className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
              <Icons.Badge />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 leading-snug mb-0.5">{c.title}</p>
              <p className="text-xs text-slate-600 mb-2">
                {c.org}{c.year ? ` · ${c.year}` : ""}
              </p>
              {c.credentialUrl && (
                <LinkBtn href={c.credentialUrl} variant="ghost">
                  <Icons.External /> View Credential
                </LinkBtn>
              )}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
