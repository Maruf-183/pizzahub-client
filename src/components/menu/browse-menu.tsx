"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { CATEGORIES } from "@/lib/menu";
import { CardSkeletons, MenuCard, type PublicItem } from "./menu-card";

const select = "rounded-md border bg-card p-2 text-sm";

export function BrowseMenu() {
  const initial = useSearchParams().get("category") ?? "";
  const [filters, setFilters] = useState({ search: "", category: initial, location: "", minPrice: "", maxPrice: "", sort: "newest" });
  const [items, setItems] = useState<PublicItem[] | null>(null);

  const set = (key: string, value: string) => setFilters((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/backend/menu?${new URLSearchParams(filters)}`, { signal: controller.signal });
        if (!response.ok) throw new Error();
        setItems(await response.json());
      } catch {
        if (controller.signal.aborted) return;
        setItems([]);
        toast.error("Could not load the menu");
      }
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [filters]);

  return (
    <>
      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <Input value={filters.search} onChange={(e) => set("search", e.target.value)} placeholder="Search by name" aria-label="Search by name" />
        <select value={filters.category} onChange={(e) => set("category", e.target.value)} aria-label="Category" className={select}>
          <option value="">All categories</option>
          {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
        </select>
        <Input value={filters.location} onChange={(e) => set("location", e.target.value)} placeholder="Location" aria-label="Location" />
        <Input type="number" min="0" value={filters.minPrice} onChange={(e) => set("minPrice", e.target.value)} placeholder="Min price" aria-label="Min price" />
        <Input type="number" min="0" value={filters.maxPrice} onChange={(e) => set("maxPrice", e.target.value)} placeholder="Max price" aria-label="Max price" />
        <select value={filters.sort} onChange={(e) => set("sort", e.target.value)} aria-label="Sort" className={select}>
          <option value="newest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>
      {!items && <CardSkeletons />}
      {items?.length === 0 && <p className="py-16 text-center text-muted-foreground">No items match your search.</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items?.map((item) => <MenuCard key={item._id} item={item} />)}
      </div>
    </>
  );
}