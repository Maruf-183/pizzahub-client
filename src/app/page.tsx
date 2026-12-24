import Link from "next/link";
import { btnPrimary } from "@/lib/styles";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 text-center">
      <h1 className="font-heading text-4xl font-bold md:text-6xl">Hot &amp; Fresh Pizza Delivered to Your Door</h1>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Discover local pizza shops and order your favourites.</p>
      <Link href="/menu" className={`mt-8 ${btnPrimary}`}>Explore Pizza Menu</Link>
    </section>
  );
}
