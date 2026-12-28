"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import type { MenuItem } from "@/lib/menu";
import { btnPrimary } from "@/lib/styles";
import { ItemForm } from "./item-form";

const action = "rounded-full border px-3 py-1 text-xs font-semibold hover:bg-accent";

export function VendorItems() {
  const [items, setItems] = useState<MenuItem[] | null>(null);
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [openId, setOpenId] = useState("");

  const load = useCallback(() => {
    api<MenuItem[]>("/vendor/menu").then(setItems).catch((error) => {
      toast.error(error.message);
      setItems([]);
    });
  }, []);

  useEffect(load, [load]);

  async function run(path: string, method: string) {
    try {
      await api(path, { method });
      toast.success("Done");
      load();
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  const confirmDelete = (id: string) =>
    toast("Delete this item?", { action: { label: "Delete", onClick: () => run(`/vendor/menu/${id}`, "DELETE") } });

  if (!items) return <div className="h-60 animate-pulse rounded-xl bg-muted" />;

  if (editing) {
    return (
      <div className="max-w-xl">
        <button onClick={() => setEditing(null)} className={`mb-4 ${action}`}>Back</button>
        <ItemForm item={editing} onSaved={() => { setEditing(null); load(); }} />
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="rounded-xl border bg-card p-10 text-center">
        <p className="mb-4 text-muted-foreground">You have no menu items yet.</p>
        <Link href="/dashboard/vendor/items/new" className={btnPrimary}>Add your first item</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article key={item._id} className="flex flex-col overflow-hidden rounded-xl border bg-card">
          <img src={item.images[0]} alt={item.itemName} className="aspect-video w-full object-cover" />
          <div className="flex flex-1 flex-col gap-2 p-4">
            <h2 className="font-heading text-lg font-bold">{item.itemName}</h2>
            <p className="text-sm text-muted-foreground">{item.category} - BDT {item.price}</p>
            <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs capitalize">{item.status}</span>
            {openId === item._id && <p className="text-sm">{item.description} ({item.location})</p>}
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              <button className={action} onClick={() => setOpenId(openId === item._id ? "" : item._id)}>Details</button>
              <button className={action} onClick={() => setEditing(item)}>Edit</button>
              {(item.status === "approved" || (item.status === "inactive" && item.approvedAt)) && (
                <button className={action} onClick={() => run(`/vendor/menu/${item._id}/availability`, "PATCH")}>
                  {item.status === "approved" ? "Deactivate" : "Activate"}
                </button>
              )}
              <button className={`${action} text-primary`} onClick={() => confirmDelete(item._id)}>Delete</button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}