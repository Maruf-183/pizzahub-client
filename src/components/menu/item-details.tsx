"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { OrderForm } from "@/components/orders/order-form";
import { Reviews } from "@/components/engage/reviews";
import { api } from "@/lib/api";
import { btnPrimary } from "@/lib/styles";
import type { PublicItem } from "./menu-card";

export function ItemDetails({ id }: { id: string }) {
  const [item, setItem] = useState<PublicItem | null>(null);
  const [error, setError] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    api<PublicItem>(`/menu/${id}`).then(setItem).catch((reason) => setError(reason.message));
  }, [id]);

  if (error) {
    return (
      <div className="py-24 text-center">
        <p className="mb-6 text-lg">{error}</p>
        <Link href="/menu" className={btnPrimary}>Back to Menu</Link>
      </div>
    );
  }
  if (!item) return <div className="h-96 animate-pulse rounded-xl bg-muted" />;

  return (
    <>
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <img src={item.images[active]} alt={item.itemName} className="aspect-4/3 w-full rounded-xl object-cover" />
        {item.images.length > 1 && (
          <div className="mt-3 flex gap-3">
            {item.images.map((image, index) => (
              <button key={image} onClick={() => setActive(index)} aria-label={`Show image ${index + 1}`}
                className={`overflow-hidden rounded-md border-2 ${index === active ? "border-primary" : "border-transparent"}`}>
                <img src={image} alt="" className="size-20 object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="space-y-4">
        <h1 className="font-heading text-4xl font-bold">{item.itemName}</h1>
        <p className="text-sm text-muted-foreground">{item.category} | {item.location}</p>
        <p className="font-semibold">
          {item.vendor.businessName || item.vendor.name}
          {item.premium && <span className="ml-2 rounded-full bg-accent px-3 py-1 text-xs">Premium</span>}
        </p>
        <p className="text-2xl font-bold text-primary">BDT {item.price}</p>
        <p className="leading-relaxed">{item.description}</p><OrderForm itemId={item._id} />
      </div>
    </div>
    <Reviews itemId={id} />
    </>
  );
}
