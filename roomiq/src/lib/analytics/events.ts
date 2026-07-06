"use client";

import { track } from "@vercel/analytics";

// 5 event contract per HANDOFF.md — keep this file as the single source of
// truth so analytics dashboards, funnels, and A/B tests all reference the same
// names. Rename here → search+replace elsewhere.

export type EventPayloads = {
  report_generated: {
    reportId: string;
    ping: number;
    style: string;
    budgetCap: number;
    totalEstimate: number;
    headlineTone: "ok" | "warning" | "risk";
  };
  report_saved: {
    reportId: string;
    provider: "google" | "line";
  };
  report_shared: {
    reportId: string;
    method: "web-share" | "clipboard";
  };
  login_prompt_shown: {
    reportId: string;
    trigger: "cta" | "auto";
  };
  login_prompt_dismissed: {
    reportId: string;
    dismissedBy: "close-button" | "backdrop" | "cta-later" | "esc";
  };
};

export function trackEvent<K extends keyof EventPayloads>(
  name: K,
  payload: EventPayloads[K],
) {
  try {
    track(name, payload as unknown as Record<string, string | number | boolean | null>);
  } catch {
    // Analytics is best-effort; never let it break the UX.
  }
}
