import { Shell } from "@/components/dashboard/shell";
import { dashboardLinks } from "@/lib/dashboard-links";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell links={dashboardLinks.customer}>{children}</Shell>;
}
