import { Card, CardContent } from "@/components/ui/card";

type Props = {
  quote: string;
  name: string;
  role: string;
  org: string;
  logoSrc?: string;
};

export default function TestimonialCard({ quote, name, role, org }: Props) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-6">
        <blockquote className="italic text-teal-700">“{quote}”</blockquote>
        <div className="mt-4 text-sm text-muted-foreground">
          <span className="font-medium not-italic text-foreground">{name}</span> — {role}, {org}
        </div>
      </CardContent>
    </Card>
  );
}


