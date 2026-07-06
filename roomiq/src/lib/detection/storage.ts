"use client";

import type { FloorplanDetection } from "@/lib/schemas/floorplan";

const KEY = "roomiq.detection.v1";

export function saveDetection(detection: FloorplanDetection) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(detection));
  } catch {
    // sessionStorage may be unavailable (private mode); non-fatal.
  }
}

export function loadDetection(): FloorplanDetection | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as FloorplanDetection) : null;
  } catch {
    return null;
  }
}

export function clearDetection() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // non-fatal
  }
}
