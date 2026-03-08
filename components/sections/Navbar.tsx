"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePortfolio } from "@/lib/context";
import { Icons } from "@/components/ui";

const NAV_LINKS = ["About", "Skills", "Experience", "Projects", "Education", "Certifications"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { data } = usePortfolio();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={[
        "fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-3.5 transition-all duration-300",
        scrolled
          ? "bg-slate-950/92 backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent",
      ].join(" ")}
    >
      {/* Logo */}
      <span className="font-display text-xl font-bold text-emerald-400 select-none">AT</span>

      {/* Nav links */}
      <div className="hidden md:flex items-center gap-5">
        {NAV_LINKS.map((l) => (
          <button
            key={l}
            onClick={() => scrollTo(l === "About" ? "about" : l.toLowerCase())}
            className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer bg-transparent border-0"
          >
            {l}
          </button>
        ))}
        <Link
          href="/blog"
          className="text-sm font-semibold text-emerald-400 bg-emerald-400/8 border border-emerald-400/20 px-3 py-1.5 rounded-lg hover:bg-emerald-400/16 transition-colors no-underline"
        >
          ✦ Blog
        </Link>
      </div>

      {/* CMS link */}
      {/* <Link
        href="/cms"
        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 hover:bg-emerald-400/16 transition-colors no-underline"
      >
        <Icons.Settings /> Manage
      </Link> */}
    </nav>
  );
}
