import type { Metadata } from "next";
import "../globals.css";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

export const metadata: Metadata = {
  title: "Vista VR | Trauma-informed immersive therapy",
  description:
    "Vista VR delivers practitioner-led, trauma-informed VR programmes for hard-to-reach groups across the UK.",
  openGraph: {
    title: "Vista VR | Trauma-informed immersive therapy",
    description:
      "Vista VR delivers practitioner-led, trauma-informed VR programmes for hard-to-reach groups across the UK.",
    url: "https://vistavr.uk",
    siteName: "Vista VR",
    type: "website",
  },
  metadataBase: new URL("https://vistavr.uk"),
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-[var(--background)] text-[var(--foreground)]">
      {/* Organization JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Vista VR",
            url: "https://vistavr.uk",
            sameAs: [],
            description:
              "Trauma-informed, immersive therapy programmes for hard-to-reach groups across the UK.",
          }),
        }}
      />
      <Header />
      <main className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {children}
      </main>
      <Footer />
    </div>
  );
}


