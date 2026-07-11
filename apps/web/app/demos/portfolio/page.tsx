"use client";

import { GlassCard } from "@/components/layout/GlassCard";
import { PortfolioChart } from "@/components/charts/PortfolioChart";
import { getPortfolioData } from "@/lib/data/loaders";

export default function PortfolioDemoPage() {
  const data = getPortfolioData();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <span className="mb-2 inline-block rounded-full bg-qil-blue/20 px-3 py-1 text-xs text-qil-blue">
        Demonstration
      </span>
      <h1 className="mb-2 text-3xl font-bold">Portfolio Overview</h1>
      <p className="mb-8 text-qil-muted">
        Interactive demo fed by Python-computed analytics data.
      </p>

      <div className="grid gap-6 lg:grid-cols-4">
        <GlassCard>
          <p className="text-xs text-qil-muted">AUM</p>
          <p className="kpi-value text-2xl font-bold text-qil-blue">{data.aum}</p>
          <p className="text-xs text-qil-teal">{data.aum_change}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-qil-muted">Sharpe (3Y)</p>
          <p className="kpi-value text-2xl font-bold text-qil-teal">{data.sharpe_ratio}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-qil-muted">Current NAV</p>
          <p className="kpi-value text-2xl font-bold">{data.current_value.toFixed(2)}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-qil-muted">Benchmark Sharpe</p>
          <p className="kpi-value text-2xl font-bold text-qil-muted">{data.sharpe_benchmark}</p>
        </GlassCard>
      </div>

      <GlassCard className="mt-6">
        <h2 className="mb-4 text-sm font-semibold tracking-widest text-qil-muted">
          PERFORMANCE (NET)
        </h2>
        <PortfolioChart data={data.performance} height={320} />
      </GlassCard>
    </div>
  );
}
