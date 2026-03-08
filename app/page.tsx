"use client";

import Link from "next/link";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import {
  SkillsSection,
  ExperienceSection,
  ProjectsSection,
  EducationSection,
  CertificationsSection,
} from "@/components/sections/PortfolioSections";
import { usePortfolio } from "@/lib/context";
import { CATEGORIES } from "@/lib/data";

export default function HomePage() {
  const { data } = usePortfolio();

  return (
    <div className="min-h-screen bg-[#080a10] text-slate-300">
      {/* Background orbs */}
      <div className="bg-orb-tl" />
      <div className="bg-orb-br" />

      <Navbar />

      <main className="relative z-10 max-w-4xl mx-auto px-6 pt-24 pb-20 flex flex-col gap-20">
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <CertificationsSection />

        {/* Blog CTA */}
        <section>
          <Link href="/blog" className="no-underline block">
            <div className="relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br from-slate-950 to-slate-900/80 border border-emerald-400/15 cursor-pointer transition-all duration-300 hover:border-emerald-400/30 hover:scale-[1.005] group">
              {/* Grid texture */}
              <div className="absolute inset-0 bg-grid pointer-events-none opacity-60" />
              <div className="relative flex items-center justify-between">
                <div>
                  <div className="flex gap-3 mb-3">
                    {(Object.values(CATEGORIES)).map((cfg, i) => (
                      <span key={i} className="text-xl" style={{ color: cfg.color }}>{cfg.icon}</span>
                    ))}
                  </div>
                  <h3 className="font-display text-2xl text-white mb-1.5">Read the Blog</h3>
                  <p className="text-sm text-slate-500">
                    Tech · Science · Engineering · Art · Philosophy — {data.posts.length} essays
                  </p>
                </div>
                <span className="text-3xl text-emerald-400 transition-transform duration-200 group-hover:translate-x-2">→</span>
              </div>
            </div>
          </Link>
        </section>

        <footer className="text-center pt-10 border-t border-white/[0.06]">
          <p className="text-xs text-slate-700">© 2025 Abdi Tefera · Built with passion in Addis Ababa</p>
        </footer>
      </main>
    </div>
  );
}
