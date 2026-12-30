import { Guard } from "@/components/dashboard/guard";
import { OrderList } from "@/components/orders/order-list";

export default function Page() {
  return (
    <Guard role="vendor">
      <h1 className="mb-6 font-heading text-3xl font-bold">Customer Orders</h1>
      <OrderList role="vendor" />
    </Guard>
  );
}