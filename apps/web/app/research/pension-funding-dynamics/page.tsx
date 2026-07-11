import Link from "next/link";
import { GlassCard } from "@/components/layout/GlassCard";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function PensionPaperPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <Link href={`${base}/research/`} className="mb-4 inline-block text-sm text-qil-blue hover:underline">
        ← Back to Research
      </Link>
      <h1 className="mb-2 text-3xl font-bold">
        Pension Funding Ratio Dynamics Under Stochastic Discount Rates
      </h1>
      <p className="mb-8 text-qil-muted">Working Paper · Quantitative Intelligence Lab · June 2026</p>
      <GlassCard className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-qil-primary">Abstract</h2>
        <p className="text-qil-muted">
          This working paper examines pension funding ratio dynamics under stochastic
          discount rates, with implications for liability-aware asset allocation.
        </p>
        <h2 className="mt-6 text-xl font-semibold text-qil-primary">Introduction</h2>
        <p className="text-qil-muted">
          Pension funds face asymmetric risks from discount rate volatility. We develop
          a simulation framework integrating stochastic liability modeling with
          mean-variance asset allocation.
        </p>
        <h2 className="mt-6 text-xl font-semibold text-qil-primary">Methodology</h2>
        <p className="text-qil-muted">
          Monte Carlo simulation of discount rate paths coupled with liability-sensitive
          portfolio optimization, implemented in qil-research and qil-scenarios.
        </p>
        <h2 className="mt-6 text-xl font-semibold text-qil-primary">Results</h2>
        <p className="text-qil-muted">
          Liability-aware allocation reduces funding ratio volatility by 15–25% relative
          to standard mean-variance benchmarks.
        </p>
        <p className="mt-6 text-sm text-qil-muted">
          Full Quarto source: <code>projects/research/pension-funding-dynamics/reports/paper.qmd</code>
        </p>
      </GlassCard>
    </div>
  );
}
