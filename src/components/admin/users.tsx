"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

type User = { _id: string; name: string; email: string; role?: string; isBlocked?: boolean; businessName?: string; subscriptionPlan?: string; createdAt: string };

export function Users() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [openId, setOpenId] = useState("");

  const load = useCallback(() => {
    api<User[]>(`/admin/users?${new URLSearchParams({ search, role })}`).then(setUsers).catch((error) => {
      toast.error(error.message);
      setUsers([]);
    });
  }, [search, role]);

  useEffect(load, [load]);

  async function toggle(user: User) {
    try {
      await api(`/admin/users/${user._id}/block`, { method: "PATCH", body: JSON.stringify({ isBlocked: !user.isBlocked }) });
      toast.success(user.isBlocked ? "User unblocked" : "User blocked");
      load();
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-3">
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or email" aria-label="Search name or email" className="max-w-xs" />
        <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="Role" className="rounded-md border bg-card p-2 text-sm">
          <option value="">All roles</option>
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      {!users && <div className="h-60 animate-pulse rounded-xl bg-muted" />}
      {users?.length === 0 && <p className="text-muted-foreground">No users found.</p>}
      <div className="space-y-3">
        {users?.map((user) => (
          <article key={user._id} className="rounded-xl border bg-card p-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold">{user.name}</p>
                <p className="break-all text-muted-foreground">{user.email} | {user.role ?? "no role"}{user.isBlocked && " | blocked"}</p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-full border px-4 py-1.5 text-xs font-semibold" onClick={() => setOpenId(openId === user._id ? "" : user._id)}>Details</button>
                {user.role !== "admin" && (
                  <button className="rounded-full border px-4 py-1.5 text-xs font-semibold text-primary" onClick={() => toggle(user)}>
                    {user.isBlocked ? "Unblock" : "Block"}
                  </button>
                )}
              </div>
            </div>
            {openId === user._id && (
              <div className="mt-3 border-t pt-3">
                <p>Joined: {new Date(user.createdAt).toLocaleDateString()}</p>
                {user.role === "vendor" && <p>Restaurant: {user.businessName} | Plan: {user.subscriptionPlan}</p>}
              </div>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
