"use client";

import { useEffect, useState } from "react";
import { CardSkeletons, MenuCard, type PublicItem } from "@/components/menu/menu-card";

export function Featured() {
  const [items, setItems] = useState<PublicItem[] | null>(null);

  useEffect(() => {
    fetch("/backend/menu/featured")
      .then((response) => (response.ok ? response.json() : []))
      .then(setItems)
      .catch(() => setItems([]));
  }, []);

  if (!items) return <CardSkeletons />;
  if (!items.length) return <p className="text-center text-muted-foreground">Featured items are coming soon.</p>;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => <MenuCard key={item._id} item={item} />)}
    </div>
  );
}