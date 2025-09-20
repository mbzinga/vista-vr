import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  title: string;
  summary: string[];
  href?: string;
};

export default function ResearchCard({ title, summary, href }: Props) {
  const inner = (
    <Card className="h-full rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-heading text-[color:var(--sidebar-primary)]">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
          {summary.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
  if (href) {
    return <Link href={href} className="block focus:outline-none focus:ring-2 focus:ring-teal-600 rounded-2xl">{inner}</Link>;
  }
  return inner;
}


