import { Guard } from "@/components/dashboard/guard";
import { Wishlist } from "@/components/engage/wishlist";

export default function Page() {
  return (
    <Guard role="customer">
      <h1 className="mb-6 font-heading text-3xl font-bold">My Wishlist</h1>
      <Wishlist />
    </Guard>
  );
}
