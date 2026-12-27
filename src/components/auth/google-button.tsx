"use client";

import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export function GoogleButton() {
  async function handleClick() {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
      newUserCallbackURL: "/select-role",
    });
    if (error) toast.error(error.message ?? "Google sign in failed");
  }

  return (
    <button type="button" onClick={handleClick} className="w-full rounded-full border bg-card px-5 py-2.5 text-sm font-semibold hover:bg-accent">
      Continue with Google
    </button>
  );
}
