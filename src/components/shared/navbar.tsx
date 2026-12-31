"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Pizza, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { btnPrimary } from "@/lib/styles";
import { ThemeToggle } from "./theme-toggle";
import { ProfileMenu } from "./profile-menu";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { data, isPending } = authClient.useSession();
  const user = data?.user;

  const links = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Browse Menu" },
    ...(user ? [{ href: "/dashboard", label: "Dashboard" }] : []),
    ...(!user && !isPending ? [{ href: "/sign-in", label: "Sign In" }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" onClick={close} className="flex items-center gap-2 font-heading text-2xl font-bold text-primary">
          <Pizza className="size-7" /> PizzaHub
        </Link>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <div className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-4 border-b bg-background p-4 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={close}
              className={`text-sm font-medium hover:text-primary ${pathname === link.href ? "text-primary" : ""}`}>
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
          {user && <ProfileMenu name={user.name} image={user.image} admin={user.role === "admin"} />}
          {!user && !isPending && <Link href="/sign-up" onClick={close} className={btnPrimary}>Sign Up</Link>}
        </div>
      </nav>
    </header>
  );
}