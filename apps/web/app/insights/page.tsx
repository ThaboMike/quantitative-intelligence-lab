import { GlassCard } from "@/components/layout/GlassCard";

const insights = [
  {
    title: "The Case for Liability-Aware Asset Allocation",
    date: "July 2026",
    excerpt:
      "Pension funds face asymmetric risks from discount rate volatility. We outline a framework for integrating liability sensitivity into strategic asset allocation.",
  },
  {
    title: "Scenario Design in an Era of Regime Shifts",
    date: "June 2026",
    excerpt:
      "Traditional Gaussian assumptions understate tail risk. Bayesian methods offer a principled approach to incorporating structural uncertainty.",
  },
];

export default function InsightsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold">Insights</h1>
      <p className="mb-8 max-w-2xl text-qil-muted">
        Weekly perspectives on quantitative finance, macro, and institutional investing.
      </p>
      <div className="space-y-4">
        {insights.map((item) => (
          <GlassCard key={item.title}>
            <p className="text-xs text-qil-muted">{item.date}</p>
            <h2 className="mt-1 text-lg font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-qil-muted">{item.excerpt}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
