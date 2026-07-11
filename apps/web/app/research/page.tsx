import { GlassCard } from "@/components/layout/GlassCard";
import Link from "next/link";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

const papers = [
  {
    title: "Pension Funding Ratio Dynamics Under Stochastic Discount Rates",
    date: "June 2026",
    type: "Working Paper",
    href: `${base}/research/pension-funding-dynamics/`,
  },
];

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold">Research</h1>
      <p className="mb-8 max-w-2xl text-qil-muted">
        Quantitative finance, econometrics, macro-finance, and pension research
        with institutional-grade rigor.
      </p>
      <div className="space-y-4">
        {papers.map((paper) => (
          <GlassCard key={paper.title}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-medium text-qil-blue">{paper.type}</span>
                <h2 className="mt-1 text-lg font-semibold">{paper.title}</h2>
                <p className="text-sm text-qil-muted">{paper.date}</p>
              </div>
              <Link
                href={paper.href}
                className="glass-btn glass-btn-blue text-sm"
              >
                Read Paper
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
