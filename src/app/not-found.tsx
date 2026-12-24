import Link from "next/link";
import { btnPrimary } from "@/lib/styles";

export default function NotFound() {
  return (
    <div className="px-4 py-32 text-center">
      <h1 className="font-heading text-6xl font-bold text-primary">404</h1>
      <p className="my-4 text-muted-foreground">This slice is missing.</p>
      <Link href="/" className={btnPrimary}>Back to Home</Link>
    </div>
  );
}
