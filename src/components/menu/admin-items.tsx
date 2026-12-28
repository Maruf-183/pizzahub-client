"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import type { MenuItem } from "@/lib/menu";

const action = "rounded-full border px-3 py-1 text-xs font-semibold hover:bg-accent";

export function AdminItems() {
  const [items, setItems] = useState<MenuItem[] | null>(null);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");

  const load = useCallback(() => {
    const query = new URLSearchParams({ status, search });
    api<MenuItem[]>(`/admin/menu?${query}`).then(setItems).catch((error) => {
      toast.error(error.message);
      setItems([]);
    });
  }, [status, search]);

  useEffect(load, [load]);

  async function run(id: string, next?: string) {
    try {
      await api(next ? `/admin/menu/${id}/status` : `/admin/menu/${id}`, {
        method: next ? "PATCH" : "DELETE",
        body: next ? JSON.stringify({ status: next }) : undefined,
      });
      toast.success("Done");
      load();
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-3">
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name" aria-label="Search by name" className="max-w-xs" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status" className="rounded-md border bg-card p-2 text-sm">
          <option value="">All status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      {!items && <div className="h-60 animate-pulse rounded-xl bg-muted" />}
      {items?.length === 0 && <p className="text-muted-foreground">No items found.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items?.map((item) => (
          <article key={item._id} className="flex flex-col overflow-hidden rounded-xl border bg-card">
            <img src={item.images[0]} alt={item.itemName} className="aspect-video w-full object-cover" />
            <div className="flex flex-1 flex-col gap-2 p-4">
              <h2 className="font-heading text-lg font-bold">{item.itemName}</h2>
              <p className="text-sm text-muted-foreground">{item.category} - BDT {item.price} - {item.location}</p>
              <p className="line-clamp-2 text-sm">{item.description}</p>
              <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs capitalize">{item.status}</span>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {item.status !== "approved" && <button className={action} onClick={() => run(item._id, "approved")}>Approve</button>}
                {item.status !== "rejected" && <button className={action} onClick={() => run(item._id, "rejected")}>Reject</button>}
                {item.status === "approved" && <button className={action} onClick={() => run(item._id, "inactive")}>Deactivate</button>}
                <button className={`${action} text-primary`} onClick={() => toast("Delete this item?", { action: { label: "Delete", onClick: () => run(item._id) } })}>Delete</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}