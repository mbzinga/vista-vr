"use client";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/programme", label: "Programme" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/research", label: "Research" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-heading text-xl tracking-tight">
          <span className="font-semibold text-[color:var(--sidebar-primary)]">Vista</span>
          <span className="opacity-80"> VR</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm hover:underline underline-offset-4">
              {n.label}
            </Link>
          ))}
          <Button asChild className="bg-[color:var(--sidebar-primary)] hover:bg-[color:var(--ring)]">
            <Link href="/contact">Request a demo</Link>
          </Button>
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-4 py-4">
                {nav.map((n) => (
                  <Link key={n.href} href={n.href} className="text-base" aria-label={n.label}>
                    {n.label}
                  </Link>
                ))}
                <Button asChild>
                  <Link href="/contact">Request a demo</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}


