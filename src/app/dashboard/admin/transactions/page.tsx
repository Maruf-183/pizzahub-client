import { Transactions } from "@/components/admin/transactions";
import { Guard } from "@/components/dashboard/guard";

export default function Page() {
  return (
    <Guard role="admin">
      <h1 className="mb-6 font-heading text-3xl font-bold">Transactions</h1>
      <Transactions />
    </Guard>
  );
}
