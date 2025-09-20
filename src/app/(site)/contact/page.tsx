import Section from "@/components/site/Section";
import ContactForm from "@/components/site/ContactForm";

export default function ContactPage() {
  return (
    <div>
      <Section title="Request a demo" subtitle="We’ll get back to you within 2 working days.">
        <ContactForm />
        <p className="text-xs text-muted-foreground mt-4">We’ll only use your information to respond to your enquiry. See our privacy policy (placeholder) for details.</p>
      </Section>
    </div>
  );
}


