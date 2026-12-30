"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Transaction = { _id: string; plan: string; amount: number; currency: string; status: string; createdAt: string; vendor: { name: string; email: string; businessName?: string } };

export function Transactions() {
  const [rows, setRows] = useState<Transaction[] | null>(null);

  useEffect(() => {
    api<Transaction[]>("/admin/transactions").then(setRows).catch((error) => {
      toast.error(error.message);
      setRows([]);
    });
  }, []);

  if (!rows) return <div className="h-60 animate-pulse rounded-xl bg-muted" />;
  if (!rows.length) return <p className="text-muted-foreground">No transactions yet.</p>;

  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <table className="w-full min-w-xl text-left text-sm">
        <thead className="bg-muted">
          <tr>{["Vendor", "Plan", "Amount", "Status", "Date"].map((head) => <th key={head} className="p-3">{head}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id} className="border-t">
              <td className="p-3">{row.vendor.businessName || row.vendor.name}<br /><span className="text-muted-foreground">{row.vendor.email}</span></td>
              <td className="p-3 capitalize">{row.plan}</td>
              <td className="p-3 uppercase">{row.currency} {row.amount}</td>
              <td className="p-3 capitalize">{row.status}</td>
              <td className="p-3">{new Date(row.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
