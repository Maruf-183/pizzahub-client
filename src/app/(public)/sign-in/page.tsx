"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { GoogleButton } from "@/components/auth/google-button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { btnPrimary } from "@/lib/styles";

export default function SignInPage() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    const { error } = await authClient.signIn.email({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    if (error) {
      setPending(false);
      toast.error(error.message ?? "Sign in failed");
      return;
    }
    const { data } = await authClient.getSession();
    toast.success("Welcome back");
    router.push(data?.user.role ? `/dashboard/${data.user.role}` : "/select-role");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="mb-8 text-center font-heading text-3xl font-bold">Sign in to PizzaHub</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input name="email" type="email" placeholder="Email" aria-label="Email" required />
        <Input name="password" type="password" placeholder="Password" aria-label="Password" required />
        <button disabled={pending} className={`w-full disabled:opacity-60 ${btnPrimary}`}>
          {pending ? "Signing in..." : "Sign In"}
        </button>
      </form>
      <div className="mt-4"><GoogleButton /></div>
      <p className="mt-6 text-center text-sm">New to PizzaHub? <Link href="/sign-up" className="text-primary">Sign Up</Link></p>
    </div>
  );
}
