"use client";

import type { Report } from "@/lib/schemas/report";

const KEY_PREFIX = "roomiq.report.v1.";

// Client-side anonymous report persistence — mirrors the Supabase 90-day TTL
// contract (Q4 → b). When Supabase is wired, this file becomes a thin
// abstraction that first checks Supabase, then falls back to localStorage.

export function saveReport(report: Report) {
  try {
    localStorage.setItem(KEY_PREFIX + report.id, JSON.stringify(report));
  } catch {
    // Storage may be unavailable (private mode); non-fatal.
  }
}

export function loadReport(id: string): Report | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY_PREFIX + id);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Report;
    // Auto-expire: if past expiresAt, remove and return null.
    if (new Date(parsed.expiresAt).getTime() < Date.now()) {
      localStorage.removeItem(KEY_PREFIX + id);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
