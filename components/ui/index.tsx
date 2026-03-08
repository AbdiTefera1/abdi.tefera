import { ReactNode, MouseEventHandler } from "react";
import { BlogCategory } from "@/types";
import { CATEGORIES } from "@/lib/data";

// ── Section Title ─────────────────────────────────────────────
export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <h2 className="font-display text-2xl font-bold text-white whitespace-nowrap">{children}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-emerald-400/40 to-transparent" />
    </div>
  );
}

// ── Glass Card ────────────────────────────────────────────────
export function GlassCard({
  children, className = "", onClick, hover = false,
}: {
  children: ReactNode; className?: string; onClick?: MouseEventHandler; hover?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={[
        "rounded-2xl p-5 bg-white/[0.03] border border-white/[0.07] transition-all duration-200",
        hover ? "cursor-pointer hover:-translate-y-0.5 hover:border-emerald-400/20 hover:shadow-xl hover:shadow-black/30" : "",
        onClick ? "cursor-pointer" : "",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

// ── Category Badge ────────────────────────────────────────────
export function CategoryBadge({ cat, small }: { cat: BlogCategory; small?: boolean }) {
  const cfg = CATEGORIES[cat];
  return (
    <span
      className={[
        "inline-block font-semibold rounded-full",
        small ? "text-[11px] px-2 py-0.5" : "text-xs px-3 py-1",
        cfg.tw, cfg.bgTw,
      ].join(" ")}
      style={{ border: `1px solid ${cfg.color}30` }}
    >
      {cfg.icon} {cat}
    </span>
  );
}

// ── Inline Tag ────────────────────────────────────────────────
export function Tag({ children, cat }: { children: ReactNode; cat?: BlogCategory }) {
  const color = cat ? CATEGORIES[cat].color : "#63d3b4";
  const bg    = cat ? CATEGORIES[cat].bg    : "rgba(99,211,180,0.10)";
  return (
    <span
      className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full mr-1 mb-1"
      style={{ color, background: bg, border: `1px solid ${color}30` }}
    >
      {children}
    </span>
  );
}

// ── Button ────────────────────────────────────────────────────
type BtnVariant = "primary" | "ghost" | "danger" | "dark";
export function Btn({
  children, onClick, variant = "primary", small = false, className = "",
}: {
  children: ReactNode; onClick?: MouseEventHandler; variant?: BtnVariant;
  small?: boolean; className?: string;
}) {
  const base = "inline-flex items-center gap-1.5 font-semibold rounded-lg transition-all duration-200 cursor-pointer border-0";
  const size = small ? "px-3 py-1 text-xs" : "px-4 py-2 text-sm";
  const variants: Record<BtnVariant, string> = {
    primary: "bg-gradient-to-br from-emerald-400 to-teal-600 text-slate-950 hover:opacity-90",
    ghost:   "bg-emerald-400/10 text-emerald-400 border border-emerald-400/25 hover:bg-emerald-400/20",
    danger:  "bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20",
    dark:    "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white",
  };
  return (
    <button onClick={onClick} className={`${base} ${size} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}

// ── External Link Button ──────────────────────────────────────
export function LinkBtn({
  href, children, variant = "ghost",
}: {
  href: string; children: ReactNode; variant?: "ghost" | "dark";
}) {
  if (!href) return null;
  const styles = {
    ghost: "bg-emerald-400/8 text-emerald-400 border border-emerald-400/25 hover:bg-emerald-400/16",
    dark:  "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white",
  };
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer"
      onClick={e => e.stopPropagation()}
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200 no-underline ${styles[variant]}`}
    >
      {children}
    </a>
  );
}

// ── Icons ─────────────────────────────────────────────────────
export const Icons = {
  GitHub: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
  External: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  ),
  LinkedIn: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  Mail: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  Phone: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z" />
    </svg>
  ),
  Badge: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  Settings: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
};

// ── Modal ─────────────────────────────────────────────────────
export function Modal({
  title, children, onClose, wide = false,
}: {
  title: string; children: ReactNode; onClose: () => void; wide?: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className={["relative w-full rounded-2xl p-6 overflow-y-auto bg-slate-950 border border-slate-800 shadow-[0_0_80px_rgba(99,211,180,0.10)]", wide ? "max-w-3xl" : "max-w-lg"].join(" ")} style={{ maxHeight: "90vh" }}>
        <h3 className="font-display text-lg text-emerald-400 mb-5">{title}</h3>
        {children}
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors flex items-center justify-center text-sm cursor-pointer border-0">
          ✕
        </button>
      </div>
    </div>
  );
}
