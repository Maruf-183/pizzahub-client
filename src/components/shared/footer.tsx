import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 text-sm md:grid-cols-4">
        <div>
          <p className="font-heading text-2xl font-bold text-primary">PizzaHub</p>
          <p className="mt-2 text-muted-foreground">Fresh pizza from local shops, delivered to your door.</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold">Explore</p>
          <Link href="/">Home</Link>
          <Link href="/menu">Browse Menu</Link>
          <Link href="/sign-up">Join PizzaHub</Link>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold">Contact</p>
          <a href="mailto:hello@pizzahub.example">hello@pizzahub.example</a>
          <p>Dhaka, Bangladesh</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold">Follow us</p>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
            <svg viewBox="0 0 24 24" className="size-4 fill-current">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </div>
      <p className="border-t py-4 text-center text-xs text-muted-foreground">&copy; 2026 PizzaHub. All rights reserved.</p>
    </footer>
  );
}
