import { Guard } from "@/components/dashboard/guard";
import { Subscription } from "@/components/payment/subscription";

export default function Page() {
  return (
    <Guard role="vendor">
      <h1 className="mb-6 font-heading text-3xl font-bold">Subscription</h1>
      <Subscription />
    </Guard>
  );
}
