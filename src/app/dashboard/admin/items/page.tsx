import { Guard } from "@/components/dashboard/guard";
import { AdminItems } from "@/components/menu/admin-items";

export default function Page() {
  return (
    <Guard role="admin">
      <h1 className="mb-6 font-heading text-3xl font-bold">Manage Menu Items</h1>
      <AdminItems />
    </Guard>
  );
}