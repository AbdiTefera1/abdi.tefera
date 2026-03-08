"use client";

import {
  createContext, useContext, useState, useEffect,
  useCallback, ReactNode,
} from "react";
import { PortfolioData } from "@/types";
import { INITIAL_DATA } from "@/lib/data";

export type ListSection =
  | "skills" | "experience" | "projects"
  | "education" | "certifications" | "posts";

interface PortfolioContextType {
  data:    PortfolioData;
  loading: boolean;
  error:   string | null;
  reload:  () => Promise<void>;
  updateHero: (payload: any) => Promise<void>;
  createItem: (section: ListSection, payload: any)              => Promise<void>;
  updateItem: (section: ListSection, id: number, payload: any)  => Promise<void>;
  deleteItem: (section: ListSection, id: number)                => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextType | null>(null);

// ── API helpers ───────────────────────────────────────────────
async function apiFetch(path: string, options?: RequestInit) {
  const res  = await fetch(path, { headers: { "Content-Type": "application/json" }, ...options });
  const json = await res.json();
  if (!json.success) throw new Error(json.error ?? "API error");
  return json.data;
}

const EP: Record<ListSection, string> = {
  skills:         "/api/skills",
  experience:     "/api/experience",
  projects:       "/api/projects",
  education:      "/api/education",
  certifications: "/api/certifications",
  posts:          "/api/posts",
};

// ── Provider ──────────────────────────────────────────────────
export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data,    setData]    = useState<PortfolioData>(INITIAL_DATA);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [hero, skills, experience, projects, education, certifications, posts] =
        await Promise.all([
          apiFetch("/api/hero"),
          apiFetch("/api/skills"),
          apiFetch("/api/experience"),
          apiFetch("/api/projects"),
          apiFetch("/api/education"),
          apiFetch("/api/certifications"),
          apiFetch("/api/posts"),
        ]);
      setData({ hero, skills, experience, projects, education, certifications, posts });
    } catch (e: any) {
      console.error("Portfolio API error:", e);
      setError(e.message ?? "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const updateHero = async (payload: any) => {
    const hero = await apiFetch("/api/hero", { method: "PUT", body: JSON.stringify(payload) });
    setData((d) => ({ ...d, hero }));
  };

  const createItem = async (section: ListSection, payload: any) => {
    const item = await apiFetch(EP[section], { method: "POST", body: JSON.stringify(payload) });
    setData((d) => ({ ...d, [section]: [...(d[section] as any[]), item] }));
  };

  const updateItem = async (section: ListSection, id: number, payload: any) => {
    const item = await apiFetch(`${EP[section]}/${id}`, { method: "PUT", body: JSON.stringify(payload) });
    setData((d) => ({ ...d, [section]: (d[section] as any[]).map((i) => (i.id === id ? item : i)) }));
  };

  const deleteItem = async (section: ListSection, id: number) => {
    await apiFetch(`${EP[section]}/${id}`, { method: "DELETE" });
    setData((d) => ({ ...d, [section]: (d[section] as any[]).filter((i) => i.id !== id) }));
  };

  return (
    <PortfolioContext.Provider value={{ data, loading, error, reload, updateHero, createItem, updateItem, deleteItem }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return ctx;
}
