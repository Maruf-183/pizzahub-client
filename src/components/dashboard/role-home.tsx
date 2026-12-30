import { Suspense } from "react";
import Loading from "@/app/loading";
import { Overview } from "@/components/dashboard/overview";
import { requireUser, type Role } from "@/lib/session";

async function Welcome({ role }: { role: Role }) {
  const user = await requireUser(role);
  return (
    <div>
      <div className="mb-6 flex items-center gap-4 rounded-xl border bg-card p-5">
        <div className="flex size-14 items-center justify-center overflow-hidden rounded-full bg-accent text-xl font-bold">
          {user.image ? <img src={user.image} alt={user.name} className="size-full object-cover" /> : user.name.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h1 className="font-heading text-2xl font-bold">{user.name}</h1>
          <p className="truncate text-sm text-muted-foreground">{user.email} | <span className="capitalize">{role}</span></p>
        </div>
      </div>
      <Overview />
    </div>
  );
}

export function RoleHome({ role }: { role: Role }) {
  return <Suspense fallback={<Loading />}><Welcome role={role} /></Suspense>;
}
