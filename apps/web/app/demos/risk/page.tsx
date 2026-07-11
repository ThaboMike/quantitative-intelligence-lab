"use client";

import { GlassCard } from "@/components/layout/GlassCard";
import riskData from "@/public/data/risk.json";

export default function RiskDemoPage() {
  const data = riskData as {
    title: string;
    var_95_1d: number;
    var_99_1d: number;
    var_benchmark: number;
    cvar_95: number;
    max_drawdown: number;
    beta: number;
    tracking_error: number;
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <span className="mb-2 inline-block rounded-full bg-qil-purple/20 px-3 py-1 text-xs text-qil-purple">
        Demonstration
      </span>
      <h1 className="mb-2 text-3xl font-bold">Risk Analytics</h1>
      <p className="mb-8 text-qil-muted">
        Value-at-Risk, stress testing, and risk factor sensitivity.
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <GlassCard accent="purple">
          <p className="text-xs text-qil-muted">VaR (95%, 1-Day)</p>
          <p className="kpi-value text-3xl font-bold text-qil-purple">{data.var_95_1d}%</p>
        </GlassCard>
        <GlassCard accent="purple">
          <p className="text-xs text-qil-muted">VaR (99%, 1-Day)</p>
          <p className="kpi-value text-3xl font-bold text-qil-purple">{data.var_99_1d}%</p>
          <p className="text-xs text-qil-muted">vs benchmark {data.var_benchmark}%</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-qil-muted">CVaR (95%)</p>
          <p className="kpi-value text-3xl font-bold">{data.cvar_95}%</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-qil-muted">Max Drawdown</p>
          <p className="kpi-value text-3xl font-bold text-red-400">{data.max_drawdown}%</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-qil-muted">Beta</p>
          <p className="kpi-value text-3xl font-bold">{data.beta}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-qil-muted">Tracking Error</p>
          <p className="kpi-value text-3xl font-bold">{data.tracking_error}%</p>
        </GlassCard>
      </div>
    </div>
  );
}
