"use client";

import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { btnPrimary } from "@/lib/styles";

type Profile = { name: string; email: string; image?: string; businessName?: string };

export function ProfileForm({ vendor }: { vendor: boolean }) {
  const { refetch } = authClient.useSession();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    api<Profile>("/profile").then(setProfile).catch((error) => toast.error(error.message));
  }, []);

  if (!profile) return <div className="h-60 animate-pulse rounded-xl bg-muted" />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    try {
      await api("/profile", { method: "PATCH", body: JSON.stringify(fields) });
      await refetch();
      toast.success("Profile updated");
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
      <p className="text-sm text-muted-foreground">{profile.email}</p>
      <Input name="name" defaultValue={profile.name} placeholder="Full name" aria-label="Full name" required minLength={2} />
      <Input name="image" type="url" defaultValue={profile.image ?? ""} placeholder="Profile image URL (optional)" aria-label="Profile image URL" />
      {vendor && <Input name="businessName" defaultValue={profile.businessName ?? ""} placeholder="Restaurant name" aria-label="Restaurant name" required />}
      <button disabled={pending} className={`disabled:opacity-60 ${btnPrimary}`}>{pending ? "Saving..." : "Save Changes"}</button>
    </form>
  );
}
