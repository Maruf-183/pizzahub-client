"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { btnPrimary } from "@/lib/styles";

export function OrderForm({ itemId }: { itemId: string }) {
  const { data } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const today = new Date().toLocaleDateString("en-CA");

  if (!data) return null;
  if (data.user.role !== "customer") {
    return <p className="text-sm text-muted-foreground">Only customers can place orders.</p>;
  }
  if (!open) return <button onClick={() => setOpen(true)} className={btnPrimary}>Order Now</button>;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    try {
      await api("/orders", { method: "POST", body: JSON.stringify({ ...fields, itemId }) });
      toast.success("Order placed");
      setOpen(false);
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border bg-card p-4">
      <label className="block text-sm">
        Delivery date
        <Input name="deliveryDate" type="date" min={today} required className="mt-1" />
      </label>
      <Input name="deliveryAddress" placeholder="Delivery address" aria-label="Delivery address" required minLength={5} />
      <textarea name="message" placeholder="Special instructions (optional)" aria-label="Special instructions" rows={3} className="w-full rounded-md border bg-card p-2 text-sm" />
      <button disabled={pending} className={`disabled:opacity-60 ${btnPrimary}`}>
        {pending ? "Placing order..." : "Confirm & Pay on Delivery"}
      </button>
    </form>
  );
}