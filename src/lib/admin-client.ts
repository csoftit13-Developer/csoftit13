"use client";

export function getCsrfCookie(): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith("csoft_csrf_token="));
  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : "";
}

export async function adminFetch<T = unknown>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const method = (options.method || "GET").toUpperCase();
  const headers = new Headers(options.headers || {});
  if (method !== "GET" && method !== "HEAD") {
    const csrf = getCsrfCookie();
    if (csrf) headers.set("X-CSRF-Token", csrf);
    if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
  }

  const res = await fetch(url, {
    ...options,
    headers,
    credentials: "same-origin",
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export async function uploadAdminFile(
  file: File,
  category = "general",
  title = "",
  altText = ""
): Promise<{ ok: boolean; media: { id: string; url: string; originalName: string } }> {
  const form = new FormData();
  form.append("file", file);
  form.append("category", category);
  form.append("title", title || file.name);
  form.append("altText", altText || file.name);
  return adminFetch("/api/admin/upload", {
    method: "POST",
    body: form,
  });
}
