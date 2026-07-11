import { GlassCard } from "@/components/layout/GlassCard";
import Link from "next/link";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function ScenariosPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold">Scenarios</h1>
      <p className="mb-8 max-w-2xl text-qil-muted">
        Forecasting, Monte Carlo simulation, Bayesian models, VAR, and stress
        testing for institutional risk management.
      </p>
      <GlassCard accent="purple">
        <h2 className="mb-2 text-lg font-semibold">Rate Shock Stress Test</h2>
        <p className="mb-4 text-sm text-qil-muted">
          Multi-factor stress scenario examining portfolio sensitivity to parallel
          yield curve shifts and credit spread widening.
        </p>
        <Link href={`${base}/research/`} className="text-sm text-qil-purple hover:underline">
          View scenario report →
        </Link>
      </GlassCard>
    </div>
  );
}
