import Section from "@/components/site/Section";
import ResearchCard from "@/components/site/ResearchCard";

export default function ResearchPage() {
  return (
    <div>
      <Section title="Outcomes" subtitle="Early findings from partner sites.">
        <div className="grid gap-4 sm:grid-cols-3">
          <ResearchCard title="Engagement ↑" summary={["Attendance improved","More time on task","Positive staff feedback"]} />
          <ResearchCard title="Attendance ↑" summary={["Increased session completion","Reduced no‑shows","Consistent routines"]} />
          <ResearchCard title="Self‑regulation ↑" summary={["Fewer escalations","Improved grounding", "Reflective practice"]} />
        </div>
      </Section>
      <Section title="Evaluation framework">
        <p className="max-w-3xl">We use simple, ethical measures agreed with partners: session attendance, observed engagement, de‑escalation events, and short reflective notes. Where appropriate we include validated short scales. Our aim is to learn, not label.</p>
      </Section>
    </div>
  );
}


