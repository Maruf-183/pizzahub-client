import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export type Role = "customer" | "vendor" | "admin";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireUser(role?: Role) {
  const session = await getSession();
  if (!session) redirect("/sign-in");
  const { user } = session;
  if (user.isBlocked) redirect("/blocked");
  if (!user.role) redirect("/select-role");
  if (role && user.role !== role) redirect(`/dashboard/${user.role}`);
  return user;
}