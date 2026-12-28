import Link from "next/link";
import { btnPrimary } from "@/lib/styles";
import type { MenuItem } from "@/lib/menu";

export type PublicItem = MenuItem & { premium: boolean; vendor: { name: string; businessName?: string } };

export function MenuCard({ item }: { item: PublicItem }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-card">
      <img src={item.images[0]} alt={item.itemName} className="aspect-4/3 w-full object-cover" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-heading text-lg font-bold">{item.itemName}</h3>
        <p className="text-sm text-muted-foreground">{item.category} | {item.location}</p>
        <p className="text-sm">{item.vendor.businessName || item.vendor.name}</p>
        {item.premium && <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold">Premium</span>}
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-bold text-primary">BDT {item.price}</span>
          <Link href={`/menu/${item._id}`} className={btnPrimary}>View Details</Link>
        </div>
      </div>
    </article>
  );
}

export function CardSkeletons() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {[1, 2, 3, 4].map((n) => <div key={n} className="h-80 animate-pulse rounded-xl bg-muted" />)}
    </div>
  );
}