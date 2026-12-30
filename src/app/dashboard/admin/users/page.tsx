import { Users } from "@/components/admin/users";
import { Guard } from "@/components/dashboard/guard";

export default function Page() {
  return (
    <Guard role="admin">
      <h1 className="mb-6 font-heading text-3xl font-bold">Manage Users</h1>
      <Users />
    </Guard>
  );
}
