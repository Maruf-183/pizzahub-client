"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { GoogleButton } from "@/components/auth/google-button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { btnPrimary } from "@/lib/styles";

export default function SignUpPage() {
  const router = useRouter();
  const [role, setRole] = useState("customer");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    setPending(true);
    const { error } = await authClient.signUp.email({
      name: text("name"),
      email: text("email"),
      password: String(form.get("password")),
      image: text("image") || undefined,
      businessName: text("businessName") || undefined,
      role,
    });
    setPending(false);
    if (error) {
      toast.error(error.message ?? "Sign up failed");
      return;
    }
    toast.success("Account created");
    router.push(`/dashboard/${role}`);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="mb-8 text-center font-heading text-3xl font-bold">Create your account</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input name="name" placeholder="Full name" aria-label="Full name" required />
        <Input name="email" type="email" placeholder="Email" aria-label="Email" required />
        <Input name="password" type="password" placeholder="Password" aria-label="Password" required minLength={6}
          pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}" title="At least 6 characters with an uppercase and a lowercase letter" />
        <Input name="image" type="url" placeholder="Profile image URL (optional)" aria-label="Profile image URL" />
        <fieldset className="flex gap-6 text-sm">
          <legend className="mb-2 font-medium">Account role</legend>
          {[["customer", "Customer"], ["vendor", "Vendor (Restaurant Owner)"]].map(([value, label]) => (
            <label key={value} className="flex items-center gap-2">
              <input type="radio" checked={role === value} onChange={() => setRole(value)} className="accent-primary" />
              {label}
            </label>
          ))}
        </fieldset>
        {role === "vendor" && <Input name="businessName" placeholder="Restaurant name" aria-label="Restaurant name" required />}
        <button disabled={pending} className={`w-full disabled:opacity-60 ${btnPrimary}`}>
          {pending ? "Creating account..." : "Sign Up"}
        </button>
      </form>
      <div className="mt-4"><GoogleButton /></div>
      <p className="mt-6 text-center text-sm">Already have an account? <Link href="/sign-in" className="text-primary">Sign In</Link></p>
    </div>
  );
}
