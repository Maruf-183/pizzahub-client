import { Shell } from "@/components/dashboard/shell";

const links = [
  ["/dashboard/vendor", "Overview"],
  ["/dashboard/vendor/items", "My Menu Items"],
  ["/dashboard/vendor/items/new", "Add Menu Item"],
  ["/dashboard/vendor/orders", "Customer Orders"],
];

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell links={links}>{children}</Shell>;
}