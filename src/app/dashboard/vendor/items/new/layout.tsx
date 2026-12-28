import { Guard } from "@/components/dashboard/guard";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Guard role="vendor">{children}</Guard>;
}