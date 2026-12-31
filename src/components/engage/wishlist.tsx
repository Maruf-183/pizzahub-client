"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import type { MenuItem } from "@/lib/menu";
import { btnPrimary } from "@/lib/styles";

export function Wishlist() {
  const [items, setItems] = useState<MenuItem[] | null>(null);

  useEffect(() => {
    api<MenuItem[]>("/favorites").then(setItems).catch((error) => {
      toast.error(error.message);
      setItems([]);
    });
  }, []);

  if (!items) return <div className="h-60 animate-pulse rounded-xl bg-muted" />;
  if (!items.length) return <p className="text-muted-foreground">Your wishlist is empty.</p>;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article key={item._id} className="flex h-full flex-col overflow-hidden rounded-xl border bg-card">
          <img src={item.images[0]} alt={item.itemName} className="aspect-video w-full object-cover" />
          <div className="flex flex-1 items-center justify-between gap-3 p-4">
            <div>
              <h2 className="font-heading font-bold">{item.itemName}</h2>
              <p className="text-sm text-primary">BDT {item.price}</p>
            </div>
            <Link href={`/menu/${item._id}`} className={btnPrimary}>View Details</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
