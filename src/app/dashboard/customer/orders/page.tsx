import { Guard } from "@/components/dashboard/guard";
import { OrderList } from "@/components/orders/order-list";

export default function Page() {
  return (
    <Guard role="customer">
      <h1 className="mb-6 font-heading text-3xl font-bold">My Orders</h1>
      <OrderList role="customer" />
    </Guard>
  );
}