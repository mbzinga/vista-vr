import Section from "@/components/site/Section";
import TestimonialCard from "@/components/site/TestimonialCard";

const items = [
  { quote: "Young people who wouldn’t attend sessions are now asking to come back.", name: "Safeguarding Lead", role: "Secondary School", org: "London" },
  { quote: "VR gives us a safe space to practice grounding and de‑escalation.", name: "Youth Worker", role: "LA Service", org: "Manchester" },
  { quote: "Attendance improved when VR was part of the routine.", name: "Head of Year", role: "School", org: "Birmingham" },
  { quote: "The programme helped reduce escalations.", name: "Registered Manager", role: "Residential Home", org: "Leeds" },
  { quote: "Practitioner support was outstanding.", name: "Service Lead", role: "LA", org: "Liverpool" },
  { quote: "Young people felt safe and understood.", name: "Pastoral Lead", role: "School", org: "Bristol" },
];

export default function TestimonialsPage() {
  return (
    <div>
      <Section title="Testimonials" subtitle="Real feedback from partners and practitioners." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((t, i) => (
          <TestimonialCard key={i} {...t} />
        ))}
      </div>
    </div>
  );
}


