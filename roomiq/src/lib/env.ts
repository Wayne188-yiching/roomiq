// Central env access with clear mock-mode fallback.
// Per Q5 decision: run without real keys until user provides them. All API
// routes check `isLiveApi()` — if false, they return deterministic mocks.

export function isLiveApi(): boolean {
  return process.env.NEXT_PUBLIC_ROOMIQ_LIVE_API === "1";
}

export function getAnthropicKey(): string | null {
  const key = process.env.ANTHROPIC_API_KEY;
  return key && key.length > 0 ? key : null;
}

export function getSupabaseConfig(): {
  url: string;
  anonKey: string;
  serviceRoleKey: string;
} | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !anonKey || !serviceRoleKey) return null;
  return { url, anonKey, serviceRoleKey };
}
