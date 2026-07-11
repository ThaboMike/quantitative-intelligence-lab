import { GlassCard } from "@/components/layout/GlassCard";
import Link from "next/link";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

const demos = [
  {
    title: "Portfolio Overview",
    description: "Holdings analysis, performance attribution, and benchmark tracking.",
    href: "/demos/portfolio/",
  },
  {
    title: "Risk Analytics",
    description: "VaR, stress testing, and risk factor sensitivity analysis.",
    href: "/demos/risk/",
  },
];

export default function AnalyticsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold">Analytics</h1>
      <p className="mb-8 max-w-2xl text-qil-muted">
        Interactive dashboards and risk engines productizing quantitative research IP.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {demos.map((demo) => (
          <GlassCard key={demo.title} accent="teal">
            <h2 className="mb-2 text-lg font-semibold">{demo.title}</h2>
            <p className="mb-4 text-sm text-qil-muted">{demo.description}</p>
            <Link
              href={`${base}${demo.href}`}
              className="glass-btn glass-btn-blue inline-block text-sm"
            >
              Open Demo
            </Link>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
