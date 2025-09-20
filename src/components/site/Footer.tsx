import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 grid gap-8 sm:grid-cols-3">
        <div>
          <div className="font-heading text-lg">Vista VR</div>
          <p className="text-sm mt-2 text-muted-foreground">
            Trauma-informed, immersive therapy programmes for hard-to-reach groups across the UK.
          </p>
        </div>
        <nav className="grid gap-2" aria-label="Footer">
          <Link href="/programme">Programme</Link>
          <Link href="/testimonials">Testimonials</Link>
          <Link href="/research">Research</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div>
          <Button asChild className="w-full sm:w-auto">
            <Link href="/contact">Request a demo</Link>
          </Button>
        </div>
      </div>
      <div className="text-center text-xs text-muted-foreground py-4 border-t">
        © {new Date().getFullYear()} Vista VR. All rights reserved.
      </div>
    </footer>
  );
}


