import { Suspense } from "react";
import Loading from "@/app/loading";
import { requireUser, type Role } from "@/lib/session";

async function Welcome({ role }: { role: Role }) {
  const user = await requireUser(role);
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold capitalize">{role} Dashboard</h1>
      <p className="mt-2 text-muted-foreground">Welcome, {user.name}</p>
    </div>
  );
}

export function RoleHome({ role }: { role: Role }) {
  return <Suspense fallback={<Loading />}><Welcome role={role} /></Suspense>;
}