import Link from "next/link";
import { Guard } from "@/components/dashboard/guard";
import { btnPrimary } from "@/lib/styles";

export default function Page() {
  return (
    <Guard role="vendor">
      <div className="px-4 py-32 text-center">
        <h1 className="font-heading text-3xl font-bold">Payment cancelled</h1>
        <p className="my-4 text-muted-foreground">You have not been charged.</p>
        <Link href="/dashboard/vendor/subscription" className={btnPrimary}>Back to Subscription</Link>
      </div>
    </Guard>
  );
}
