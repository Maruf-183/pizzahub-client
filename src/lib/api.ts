import { authClient } from "./auth-client";

export async function api<T>(path: string, init: RequestInit = {}) {
  const { data } = await authClient.token();
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${data?.token}`);
  if (typeof init.body === "string") headers.set("Content-Type", "application/json");
  const response = await fetch(`/backend${path}`, { ...init, headers });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message ?? "Request failed");
  return result as T;
}