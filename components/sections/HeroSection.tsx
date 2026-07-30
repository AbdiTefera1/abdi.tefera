"use client";

import { usePortfolio } from "@/lib/context";
import { Icons } from "@/components/ui";

export default function HeroSection() {
  const { data } = usePortfolio();
  const { hero } = data;
  const initials = hero.name.split(" ").map((n) => n[0]).join("");

  return (
    <section id="about" className="flex flex-col md:flex-row gap-8 items-start">
      {/* Avatar */}
      <div className="shrink-0 w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-bold font-display bg-primary/10 border border-primary/30 text-primary">
        {initials}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-primary mb-2 flex items-center gap-1.5">
          📍 {hero.location}
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-2">
          {hero.name}
        </h1>
        <p className="text-lg text-primary mb-4">{hero.title}</p>
        <p className="text-sm text-slate-600 leading-relaxed mb-6 max-w-2xl">{hero.summary}</p>

        {/* Contact / Social Links */}
        <div className="flex flex-wrap gap-3">
          {hero.email && (
            <a
              href={`mailto:${hero.email}`}
              className="flex items-center gap-2 text-sm px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-primary/50 hover:text-slate-900 transition-all no-underline"
            >
              <Icons.Mail /> {hero.email}
            </a>
          )}

          {hero.phone && (
            <span className="flex items-center gap-2 text-sm px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700">
              <Icons.Phone /> {hero.phone}
            </span>
          )}

          {hero.linkedin && (
            <a
              href={hero.linkedin} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold px-3.5 py-2 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400 hover:bg-blue-500/20 transition-all no-underline"
            >
              <Icons.LinkedIn /> LinkedIn
            </a>
          )}

          {hero.github && (
            <a
              href={hero.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold px-3.5 py-2 rounded-xl bg-black/5 border border-black/10 text-slate-700 hover:bg-black/10 hover:text-slate-900 transition-all no-underline"
            >
              <Icons.GitHub /> GitHub
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
