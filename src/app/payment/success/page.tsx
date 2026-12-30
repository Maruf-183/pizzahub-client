import { Guard } from "@/components/dashboard/guard";
import { PaymentSuccess } from "@/components/payment/subscription";

export default function Page() {
  return (
    <Guard role="vendor">
      <PaymentSuccess />
    </Guard>
  );
}
