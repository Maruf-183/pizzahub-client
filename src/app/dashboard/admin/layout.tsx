import { Shell } from "@/components/dashboard/shell";

const links = [
  ["/dashboard/admin", "Overview"],
  ["/dashboard/admin/items", "Manage Menu Items"],
];

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell links={links}>{children}</Shell>;
}