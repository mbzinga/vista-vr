import Hero from "@/components/site/Hero";
import Section from "@/components/site/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TestimonialCard from "@/components/site/TestimonialCard";
import ResearchCard from "@/components/site/ResearchCard";
import Link from "next/link";
import { Users, GraduationCap, Home as HomeIcon, CheckCircle } from "lucide-react";
export const dynamic = "force-static";

export default function HomePage() {
  return (
    <div>
      <Hero />

      <Section title="Trusted contexts" subtitle="Programmes co-designed with practitioners.">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="rounded-2xl">
            <CardHeader className="flex-row items-center gap-2">
              <Users className="h-5 w-5 text-teal-600" />
              <CardTitle>Local Authorities</CardTitle>
            </CardHeader>
            <CardContent>Safeguarded, measurable sessions across youth and social care.</CardContent>
          </Card>
          <Card className="rounded-2xl">
            <CardHeader className="flex-row items-center gap-2">
              <GraduationCap className="h-5 w-5 text-teal-600" />
              <CardTitle>Special Schools</CardTitle>
            </CardHeader>
            <CardContent>Build trust and self‑regulation with structured VR routines.</CardContent>
          </Card>
          <Card className="rounded-2xl">
            <CardHeader className="flex-row items-center gap-2">
              <HomeIcon className="h-5 w-5 text-teal-600" />
              <CardTitle>Residential Homes</CardTitle>
            </CardHeader>
            <CardContent>Engaging activities that support de‑escalation and reflection.</CardContent>
          </Card>
        </div>
      </Section>

      <Section title="How it works">
        <div className="grid gap-4 sm:grid-cols-3">
          {["Assess needs", "Build trust in VR", "Measure engagement & outcomes"].map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-teal-600" />
              <span>{s}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="What people say">
        <div className="grid gap-4 sm:grid-cols-2">
          <TestimonialCard quote="Young people who wouldn’t attend sessions are now asking to come back." name="Safeguarding Lead" role="Secondary School" org="London" />
          <TestimonialCard quote="VR gives us a safe space to practice grounding and de‑escalation." name="Youth Worker" role="LA Service" org="Manchester" />
        </div>
        <div className="mt-4">
          <Link href="/testimonials" className="underline underline-offset-4">See more testimonials</Link>
        </div>
      </Section>

      <Section title="Evidence & evaluation">
        <div className="grid gap-4 sm:grid-cols-2">
          <ResearchCard title="Engagement ↑" summary={["Session attendance increased","More time on task","Positive staff feedback"]} href="/research" />
          <ResearchCard title="Self‑regulation ↑" summary={["Fewer escalations","Improved grounding routines","Reflective practice"]} href="/research" />
        </div>
        <div className="mt-4">
          <Link href="/research" className="underline underline-offset-4">Read more</Link>
        </div>
      </Section>
    </div>
  );
}


