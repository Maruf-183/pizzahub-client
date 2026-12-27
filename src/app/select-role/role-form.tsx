"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { btnPrimary } from "@/lib/styles";
import { saveRole } from "./actions";

export function RoleForm() {
  const [role, setRole] = useState("customer");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get("businessName") ?? "");
    setPending(true);
    if (await saveRole(role, name)) {
      window.location.assign(`/dashboard/${role}`);
      return;
    }
    setPending(false);
    toast.error("Could not save your role");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="Account role" className="w-full rounded-md border bg-card p-2 text-sm">
        <option value="customer">Customer</option>
        <option value="vendor">Vendor (Restaurant Owner)</option>
      </select>
      {role === "vendor" && <Input name="businessName" placeholder="Restaurant name" aria-label="Restaurant name" required />}
      <button disabled={pending} className={`w-full disabled:opacity-60 ${btnPrimary}`}>Continue</button>
    </form>
  );
}