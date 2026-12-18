import type { ListSectionKey, SiteContent } from "./types";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export function getContent() {
  return request<SiteContent>("/content");
}

export function updateSection(
  section: string,
  payload: Record<string, unknown>,
) {
  return request(`/content/${section}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function addItem(
  section: ListSectionKey,
  payload: Record<string, unknown>,
) {
  return request(`/content/${section}/items`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateItem(
  section: ListSectionKey,
  id: string,
  payload: Record<string, unknown>,
) {
  return request(`/content/${section}/items/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function removeItem(section: ListSectionKey, id: string) {
  return request(`/content/${section}/items/${id}`, { method: "DELETE" });
}
