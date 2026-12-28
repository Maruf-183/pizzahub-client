"use client";

import { useRouter } from "next/navigation";
import { ItemForm } from "@/components/menu/item-form";

export default function NewItemForm() {
  const router = useRouter();
  return (
    <div className="max-w-xl">
      <h1 className="mb-6 font-heading text-3xl font-bold">Add Menu Item</h1>
      <ItemForm onSaved={() => router.push("/dashboard/vendor/items")} />
    </div>
  );
}