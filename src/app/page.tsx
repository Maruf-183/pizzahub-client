import Link from "next/link";
import { Beef, CupSoda, Leaf, Pizza, Salad, Star } from "lucide-react";
import { Featured } from "@/components/home/featured";
import { Reveal } from "@/components/home/reveal";
import { CATEGORIES } from "@/lib/menu";
import { btnPrimary } from "@/lib/styles";

const icons = [Pizza, Leaf, Beef, Star, Salad, CupSoda];

const reasons = [
  ["Local restaurants", "Order from pizza shops in your own area."],
  ["Reviewed menus", "Every item is checked by our team before it goes live."],
  ["Easy tracking", "Follow each order from pending to accepted."],
];

const steps = [
  ["1. Browse", "Search and filter to find your favourite pizza."],
  ["2. Order", "Choose a delivery date and address."],
  ["3. Enjoy", "The restaurant accepts and delivers to your door."],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Reveal>
        <h2 className="mb-8 text-center font-heading text-3xl font-bold">{title}</h2>
        {children}
      </Reveal>
    </section>
  );
}

function InfoCards({ data }: { data: string[][] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {data.map(([title, text]) => (
        <div key={title} className="rounded-xl border bg-card p-6">
          <h3 className="mb-2 font-heading text-lg font-bold">{title}</h3>
          <p className="text-muted-foreground">{text}</p>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="bg-[linear-gradient(rgba(30,12,6,.65),rgba(30,12,6,.65)),url('/hero.svg')] bg-cover bg-center px-4 py-32 text-center text-white">
        <Reveal>
          <h1 className="mx-auto max-w-3xl font-heading text-4xl font-bold md:text-6xl">Hot &amp; Fresh Pizza Delivered to Your Door</h1>
          <p className="mx-auto mt-4 max-w-xl">Discover local pizza shops and order your favourites.</p>
          <Link href="/menu" className={`mt-8 ${btnPrimary}`}>Explore Pizza Menu</Link>
        </Reveal>
      </section>
      <Section title="Featured Menu Items"><Featured /></Section>
      <Section title="Pizza Categories">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {CATEGORIES.map((category, index) => {
            const Icon = icons[index];
            return (
              <Link key={category} href={`/menu?category=${encodeURIComponent(category)}`} className="flex flex-col items-center gap-3 rounded-xl border bg-card p-6 text-center font-semibold hover:border-primary">
                <Icon className="size-8 text-primary" />
                {category}
              </Link>
            );
          })}
        </div>
      </Section>
      <Section title="Why Choose PizzaHub?"><InfoCards data={reasons} /></Section>
      <Section title="How PizzaHub Works"><InfoCards data={steps} /></Section>
    </>
  );
}
