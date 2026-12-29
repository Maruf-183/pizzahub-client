"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { CATEGORIES, type MenuItem } from "@/lib/menu";
import { btnPrimary } from "@/lib/styles";
import { drawPizza } from "@/lib/sample-pizza";

export function ItemForm({ item, onSaved }: { item?: MenuItem; onSaved: () => void }) {
  const [pending, setPending] = useState(false);

    async function addSamplePhoto() {
       const remote = await fetch("/api/photo", { method: "POST", signal: AbortSignal.timeout(5000) })
      .then((response) => (response.ok ? response.blob() : null))
      .catch(() => null);
    const blob = remote && remote.size <= 1024 * 1024 ? remote : await drawPizza();
    const transfer = new DataTransfer();
    transfer.items.add(new File([blob], "pizza.jpg", { type: blob.type }));
    (document.getElementById("images") as HTMLInputElement).files = transfer.files;
    toast.success("Sample photo selected");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = new FormData(event.currentTarget);
    const files = body.getAll("images") as File[];
    if (files.length > 4 || files.some((file) => file.size > 1024 * 1024)) {
      toast.error("Upload up to 4 images, 1 MB each");
      return;
    }
    setPending(true);
    try {
      await api(item ? `/vendor/menu/${item._id}` : "/vendor/menu", { method: item ? "PATCH" : "POST", body });
      toast.success("Item sent for admin review");
      onSaved();
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input name="itemName" defaultValue={item?.itemName} placeholder="Item name" aria-label="Item name" required minLength={2} />
      <select name="category" defaultValue={item?.category} aria-label="Category" className="w-full rounded-md border bg-card p-2 text-sm">
        {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
      </select>
      <textarea name="description" defaultValue={item?.description} placeholder="Description (at least 10 characters)" aria-label="Description" required minLength={10} rows={4} className="w-full rounded-md border bg-card p-2 text-sm" />
      <Input name="price" type="number" step="0.01" min="1" defaultValue={item?.price} placeholder="Price (BDT)" aria-label="Price" required />
      <Input name="location" defaultValue={item?.location} placeholder="Area / City" aria-label="Location" required />
      <label className="block text-sm">
        Images (JPG, PNG, WEBP){item && " - leave empty to keep current ones"}
        <Input id="images" name="images" type="file" accept="image/jpeg,image/png,image/webp" multiple required={!item} className="mt-1" />
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={addSamplePhoto} className="rounded-full border px-4 py-2 text-sm font-semibold hover:bg-accent">
          Use sample photo
        </button>
        <button type="submit" disabled={pending} className={`disabled:opacity-60 ${btnPrimary}`}>
          {pending ? "Saving..." : item ? "Update Item" : "Add Item"}
        </button>
      </div>
    </form>
  );
}