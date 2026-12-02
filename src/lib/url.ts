const SAFE_URL_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

export function sanitizeSafeUrl(
  rawUrl: string | null | undefined,
  fallback = ""
): string {
  if (!rawUrl) return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (SAFE_URL_PROTOCOLS.has(parsed.protocol)) {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}
