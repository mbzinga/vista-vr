import Section from "@/components/site/Section";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div>
      <Section title="Who we support" subtitle="Refugees, excluded young people, those impacted by trauma.">
        <p className="max-w-3xl">We partner with local authorities, special schools, and residential homes to deliver practitioner-led VR programmes that build trust and engagement.</p>
      </Section>
      <Section title="Trauma-informed approach">
        <p className="max-w-3xl">Sessions are structured, predictable and co-regulated. VR is a tool for grounding and exploration, not a gimmick. Practitioners guide each session with safety and dignity at the centre.</p>
      </Section>
      <Section title="Practicalities">
        <ul className="list-disc pl-6 space-y-1">
          <li>Headset logistics handled by our team</li>
          <li>Safeguarding-first delivery standards</li>
          <li>Data privacy compliant (<Link href="#" className="underline">full policy</Link>)</li>
        </ul>
      </Section>
      <Section>
        <Link href="/contact" className="underline underline-offset-4">Request a demo</Link>
      </Section>
    </div>
  );
}


