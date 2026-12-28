import { Suspense } from "react";
import { BrowseMenu } from "@/components/menu/browse-menu";
import { CardSkeletons } from "@/components/menu/menu-card";

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 font-heading text-3xl font-bold">Browse Menu</h1>
      <Suspense fallback={<CardSkeletons />}><BrowseMenu /></Suspense>
    </div>
  );
}