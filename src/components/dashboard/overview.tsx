"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Stats = { cards: Record<string, number | string>; chart: { _id: string; count: number }[] };

const colors: Record<string, string> = { pending: "#f28c28", accepted: "#4f7a2a", rejected: "#c8321e", cancelled: "#8a776c" };

export function Overview() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api<Stats>("/stats").then(setStats).catch((error) => toast.error(error.message));
  }, []);

  if (!stats) return <div className="h-60 animate-pulse rounded-xl bg-muted" />;

  const total = stats.chart.reduce((sum, row) => sum + row.count, 0);
  const max = Math.max(1, ...stats.chart.map((row) => row.count));
  let used = 0;
  const slices = stats.chart.map((row) => {
    const start = used;
    used += (row.count / total) * 100;
    return `${colors[row._id]} ${start}% ${used}%`;
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {Object.entries(stats.cards).map(([label, value]) => (
          <div key={label} className="rounded-xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 font-heading text-3xl font-bold capitalize text-primary">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border bg-card p-5">
          <h2 className="mb-4 font-heading text-lg font-bold">Orders by status</h2>
          {!total && <p className="text-sm text-muted-foreground">No orders yet.</p>}
          {stats.chart.map((row) => (
            <div key={row._id} className="mb-3">
              <p className="mb-1 flex justify-between text-sm capitalize"><span>{row._id}</span><span>{row.count}</span></p>
              <div className="h-3 rounded-full bg-muted">
                <div className="h-3 rounded-full" style={{ width: `${(row.count / max) * 100}%`, background: colors[row._id] }} />
              </div>
            </div>
          ))}
        </section>
        <section className="flex flex-col items-center rounded-xl border bg-card p-5">
          <h2 className="mb-4 self-start font-heading text-lg font-bold">Order share</h2>
          <div className="size-40 rounded-full bg-muted" style={total ? { background: `conic-gradient(${slices.join(", ")})` } : undefined} />
          <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs capitalize">
            {stats.chart.map((row) => (
              <span key={row._id} className="flex items-center gap-1">
                <span className="size-3 rounded-full" style={{ background: colors[row._id] }} />
                {row._id} {Math.round((row.count / total) * 100)}%
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
