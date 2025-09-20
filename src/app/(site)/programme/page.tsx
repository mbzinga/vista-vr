import Section from "@/components/site/Section";
import Link from "next/link";

export default function ProgrammePage() {
  return (
    <div>
      <Section title="Programme overview" subtitle="Practitioner-led VR therapy sessions for trust, engagement and regulation." />
      <Section title="Structure">
        <ul className="list-disc pl-6 space-y-1">
          <li>Assess needs and goals</li>
          <li>Build trust with predictable VR routines</li>
          <li>Measure engagement and outcomes</li>
        </ul>
      </Section>
      <Section>
        <Link href="/contact" className="underline underline-offset-4">Talk to us about delivery</Link>
      </Section>
    </div>
  );
}


