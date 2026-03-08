// lib/api.ts
// Shared helpers for all API routes

import { NextResponse } from "next/server";

export type ApiResponse<T = unknown> =
  | { success: true;  data: T }
  | { success: false; error: string };

export function ok<T>(data: T, status = 200) {
  return NextResponse.json<ApiResponse<T>>({ success: true, data }, { status });
}

export function err(message: string, status = 400) {
  return NextResponse.json<ApiResponse<never>>({ success: false, error: message }, { status });
}

export function serverError(e: unknown) {
  console.error("[API Error]", e);
  const message = e instanceof Error ? e.message : "Internal server error";
  return err(message, 500);
}

/** Parse JSON tags stored as string in SQLite */
export function parseTags(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return raw ? raw.split(",").map((t) => t.trim()).filter(Boolean) : [];
  }
}

/** Stringify tags array for storage */
export function stringifyTags(tags: string[] | string): string {
  if (typeof tags === "string") {
    // Could be JSON or CSV — normalise
    try {
      const parsed = JSON.parse(tags);
      return JSON.stringify(Array.isArray(parsed) ? parsed : [tags]);
    } catch {
      return JSON.stringify(tags.split(",").map((t) => t.trim()).filter(Boolean));
    }
  }
  return JSON.stringify(tags);
}
