"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { btnPrimary } from "@/lib/styles";

type Status = { premium: boolean; expiresAt: string | null };

export function Subscription() {
  const [status, setStatus] = useState<Status | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    api<Status>("/payments/status").then(setStatus).catch((error) => toast.error(error.message));
  }, []);

  async function upgrade() {
    setPending(true);
    try {
      const { url } = await api<{ url: string }>("/payments/checkout", { method: "POST" });
      window.location.assign(url);
    } catch (error) {
      toast.error((error as Error).message);
      setPending(false);
    }
  }

  async function cancel() {
    try {
      const { message } = await api<{ message: string }>("/payments/cancel", { method: "POST" });
      toast.success(message);
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  if (!status) return <div className="h-60 animate-pulse rounded-xl bg-muted" />;

  const plans = [
    { name: "Free", price: "$0", current: !status.premium, perks: ["Up to 3 active menu items", "Vendor dashboard", "Order management"] },
    { name: "Premium", price: "$10 / month", current: status.premium, perks: ["Unlimited active items", "Premium badge", "Featured placement", "All Free features"] },
  ];

  return (
    <div className="grid max-w-3xl gap-4 md:grid-cols-2">
      {plans.map((plan) => (
        <section key={plan.name} className={`flex flex-col rounded-xl border bg-card p-6 ${plan.current ? "border-primary" : ""}`}>
          <h2 className="font-heading text-xl font-bold">{plan.name}{plan.current && " (current)"}</h2>
          <p className="my-3 text-2xl font-bold text-primary">{plan.price}</p>
          <ul className="mb-6 space-y-2 text-sm">
            {plan.perks.map((perk) => <li key={perk}>{perk}</li>)}
          </ul>
          {plan.name === "Premium" && (
            <div className="mt-auto">
              {status.premium ? (
                <>
                  {status.expiresAt && <p className="mb-3 text-sm">Period ends: {new Date(status.expiresAt).toLocaleDateString()}</p>}
                  <button onClick={cancel} className="rounded-full border px-5 py-2 text-sm font-semibold">Cancel Subscription</button>
                </>
              ) : (
                <button onClick={upgrade} disabled={pending} className={`disabled:opacity-60 ${btnPrimary}`}>
                  {pending ? "Redirecting..." : "Upgrade to Premium"}
                </button>
              )}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

export function PaymentSuccess() {
  const [premium, setPremium] = useState(false);
  const [tries, setTries] = useState(0);

  const check = useCallback(() => {
    api<Status>("/payments/status").then((status) => setPremium(status.premium)).catch(() => {});
  }, []);

  useEffect(() => {
    if (premium || tries > 10) return;
    const timer = setTimeout(() => {
      check();
      setTries((count) => count + 1);
    }, 2000);
    return () => clearTimeout(timer);
  }, [premium, tries, check]);

  return (
    <div className="px-4 py-32 text-center">
      <h1 className="font-heading text-3xl font-bold">{premium ? "Welcome to Premium!" : "Confirming your payment..."}</h1>
      <p className="my-4 text-muted-foreground">
        {premium ? "Your subscription is active." : "Premium starts once Stripe confirms the payment."}
      </p>
      <Link href="/dashboard/vendor/subscription" className={btnPrimary}>View Subscription</Link>
    </div>
  );
}
