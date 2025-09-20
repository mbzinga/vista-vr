"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="py-16 sm:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-heading text-4xl sm:text-5xl tracking-tight text-[color:var(--sidebar-primary)]"
        >
          Vista VR — New perspectives in therapy.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-lg text-muted-foreground"
        >
          Trauma-informed, immersive programmes for hard-to-reach groups.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <Button asChild className="bg-blue-500 hover:bg-teal-600">
            <Link href="/contact">Request a demo</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/research">See evidence</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}


