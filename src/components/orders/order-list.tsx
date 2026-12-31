"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { btnPrimary } from "@/lib/styles";

type Order = {
  _id: string;
  status: string;
  deliveryDate: string;
  deliveryAddress: string;
  message: string;
  createdAt: string;
  statusHistory: { status: string; at: string }[];
  item?: { itemName: string; images: string[]; price: number };
  vendor: { name: string; businessName?: string };
  customer: { name: string; email: string };
};

const action = "rounded-full border px-4 py-1.5 text-xs font-semibold hover:bg-accent";

export function OrderList({ role }: { role: "customer" | "vendor" }) {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [openId, setOpenId] = useState("");

  const load = useCallback(() => {
    api<Order[]>("/orders").then(setOrders).catch((error) => {
      toast.error(error.message);
      setOrders([]);
    });
  }, []);

  useEffect(load, [load]);

  async function update(path: string, status?: string) {
    try {
      await api(path, { method: "PATCH", body: status && JSON.stringify({ status }) });
      toast.success("Order updated");
    } catch (error) {
      toast.error((error as Error).message);
    }
    load();
  }

  if (!orders) return <div className="h-60 animate-pulse rounded-xl bg-muted" />;

  if (!orders.length) {
    return (
      <div className="rounded-xl border bg-card p-10 text-center">
        <p className="mb-4 text-muted-foreground">No orders yet.</p>
        {role === "customer" && <Link href="/menu" className={btnPrimary}>Browse Menu</Link>}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <article key={order._id} className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:flex-row">
          {order.item && <img src={order.item.images[0]} alt={order.item.itemName} className="size-28 rounded-lg object-cover" />}
          <div className="min-w-0 flex-1 space-y-1 text-sm">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-heading text-lg font-bold">{order.item?.itemName ?? "Item removed"}</h2>
              <span className="rounded-full bg-accent px-3 py-1 text-xs capitalize">{order.status}</span>
            </div>
            <p className="text-muted-foreground">
              {role === "customer"
                ? order.vendor.businessName || order.vendor.name
                : `${order.customer.name} (${order.customer.email})`}
            </p>
            <p>Delivery: {order.deliveryDate} | {order.deliveryAddress}</p>
            <p>Requested: {new Date(order.createdAt).toLocaleDateString()}</p>
            {role === "vendor" && order.message && <p>Message: {order.message}</p>}
            {openId === order._id && (
              <div className="pt-2">
                {role === "customer" && order.message && <p>Message: {order.message}</p>}
                <ol className="mt-2 border-l-2 border-primary pl-4">
                  {order.statusHistory.map((step) => (
                    <li key={step.at} className="capitalize">{step.status} - {new Date(step.at).toLocaleString()}</li>
                  ))}
                </ol>
              </div>
            )}
            <div className="flex flex-wrap gap-2 pt-2">
              <button className={action} onClick={() => setOpenId(openId === order._id ? "" : order._id)}>Details</button>
              {order.status === "pending" && role === "customer" && (
                <button className={`${action} text-primary`} onClick={() => update(`/orders/${order._id}/cancel`)}>Cancel Order</button>
              )}
              {order.status === "pending" && role === "vendor" && (
                <>
                  <button className={action} onClick={() => update(`/orders/${order._id}/status`, "accepted")}>Accept</button>
                  <button className={`${action} text-primary`} onClick={() => update(`/orders/${order._id}/status`, "rejected")}>Reject</button>
                </>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}