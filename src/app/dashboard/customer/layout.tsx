import { Shell } from "@/components/dashboard/shell";

const links = [
  ["/dashboard/customer", "Overview"],
  ["/dashboard/customer/orders", "My Orders"],
];

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell links={links}>{children}</Shell>;
}