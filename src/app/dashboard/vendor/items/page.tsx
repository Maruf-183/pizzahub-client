import { Guard } from "@/components/dashboard/guard";
import { VendorItems } from "@/components/menu/vendor-items";

export default function Page() {
  return (
    <Guard role="vendor">
      <h1 className="mb-6 font-heading text-3xl font-bold">My Menu Items</h1>
      <VendorItems />
    </Guard>
  );
}