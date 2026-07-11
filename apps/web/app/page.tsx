import Link from "next/link";
import { FileText, BarChart3, LayoutDashboard, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/layout/GlassCard";
import { PortfolioChart } from "@/components/charts/PortfolioChart";
import { Sparkline } from "@/components/charts/Sparkline";
import { getPortfolioData } from "@/lib/data/loaders";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

const units = [
  {
    icon: FileText,
    title: "Research Lab",
    description:
      "Rigorous quantitative finance, econometrics, and macro-finance research for institutional investors.",
    href: "/research/",
    linkLabel: "Explore Research",
    accent: "blue" as const,
    color: "text-qil-blue",
  },
  {
    icon: BarChart3,
    title: "Scenario Intelligence",
    description:
      "Forecasting, Monte Carlo simulation, stress testing, and climate scenarios for risk-aware decision making.",
    href: "/scenarios/",
    linkLabel: "Explore Scenarios",
    accent: "purple" as const,
    color: "text-qil-purple",
  },
  {
    icon: LayoutDashboard,
    title: "Analytics Platform",
    description:
      "Interactive dashboards, risk engines, and portfolio analytics productizing research IP.",
    href: "/analytics/",
    linkLabel: "Explore Analytics",
    accent: "teal" as const,
    color: "text-qil-teal",
  },
];

const sparkSharpe = Array.from({ length: 20 }, (_, i) => ({
  v: 1.0 + Math.sin(i * 0.4) * 0.15 + i * 0.01,
}));
const sparkVar = Array.from({ length: 20 }, (_, i) => ({
  v: -1.5 - Math.cos(i * 0.3) * 0.3,
}));

export default function HomePage() {
  const portfolio = getPortfolioData();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-16">
      {/* Hero */}
      <section className="relative flex min-h-[70vh] flex-col justify-center py-16 lg:flex-row lg:items-center lg:gap-12">
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Institutional Quantitative Intelligence
          </h1>
          <p className="max-w-xl text-lg text-qil-muted">
            Research, scenario analysis, and analytics for pension funds, banks,
            insurers, and institutional investors.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href={`${base}/research/`}
              className="glass-btn glass-btn-blue inline-flex items-center gap-2"
            >
              <FileText className="h-4 w-4" />
              View Research
            </Link>
            <Link
              href={`${base}/demos/portfolio/`}
              className="glass-btn glass-btn-purple inline-flex items-center gap-2"
            >
              <LayoutDashboard className="h-4 w-4" />
              Explore Demos
            </Link>
          </div>
        </div>
        <div className="relative mt-12 flex-1 lg:mt-0">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-qil-blue/20 to-qil-purple/20 blur-3xl" />
          <div className="relative h-64 rounded-2xl border border-white/10 bg-gradient-to-br from-qil-blue/10 to-qil-purple/10 lg:h-80" />
        </div>
      </section>

      {/* Business unit cards */}
      <section className="grid gap-6 py-12 md:grid-cols-3">
        {units.map((unit) => (
          <GlassCard key={unit.title} accent={unit.accent} className="flex flex-col">
            <unit.icon className={`mb-4 h-8 w-8 ${unit.color}`} />
            <h3 className="mb-2 text-lg font-semibold">{unit.title}</h3>
            <p className="mb-6 flex-1 text-sm text-qil-muted">{unit.description}</p>
            <Link
              href={`${base}${unit.href}`}
              className={`inline-flex items-center gap-1 text-sm font-medium ${unit.color} hover:underline`}
            >
              {unit.linkLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </GlassCard>
        ))}
      </section>

      {/* Dashboard preview */}
      <section className="py-8">
        <GlassCard className="overflow-hidden p-0">
          <div className="grid lg:grid-cols-12">
            {/* Sidebar */}
            <div className="border-b border-white/10 p-6 lg:col-span-2 lg:border-b-0 lg:border-r">
              <p className="mb-4 text-xs font-semibold tracking-widest text-qil-muted">
                PORTFOLIO OVERVIEW
              </p>
              <select className="glass mb-4 w-full rounded-lg px-3 py-2 text-sm">
                <option>Total Fund</option>
              </select>
              <nav className="space-y-1 text-sm">
                {["Overview", "Performance", "Risk Analytics", "Attribution", "Holdings", "Transactions"].map(
                  (item, i) => (
                    <div
                      key={item}
                      className={`rounded-lg px-3 py-2 ${
                        i === 0 ? "bg-qil-blue/20 text-qil-primary" : "text-qil-muted"
                      }`}
                    >
                      {item}
                    </div>
                  )
                )}
              </nav>
            </div>

            {/* Chart */}
            <div className="border-b border-white/10 p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-widest text-qil-muted">
                    PORTFOLIO PERFORMANCE (NET)
                  </h4>
                  <p className="text-xs text-qil-muted">Jan 1, 2015 – May 16, 2024</p>
                </div>
                <div className="flex gap-1 text-xs">
                  {["1M", "3M", "YTD", "1Y", "3Y", "5Y", "10Y", "All"].map((t) => (
                    <span
                      key={t}
                      className={`rounded px-2 py-1 ${
                        t === "1Y" ? "bg-qil-blue/20 text-qil-primary" : "text-qil-muted"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <PortfolioChart data={portfolio.performance} height={220} />
              <p className="mt-2 text-right">
                <span className="kpi-value text-2xl font-semibold text-qil-teal">
                  {portfolio.current_value.toFixed(2)}
                </span>
              </p>
            </div>

            {/* KPIs */}
            <div className="space-y-6 p-6 lg:col-span-3">
              <div>
                <p className="text-xs text-qil-muted">Sharpe Ratio (3Y)</p>
                <p className="kpi-value text-3xl font-bold text-qil-teal">
                  {portfolio.sharpe_ratio}
                </p>
                <p className="text-xs text-qil-muted">
                  vs benchmark {portfolio.sharpe_benchmark}
                </p>
                <Sparkline data={sparkSharpe} color="#2dd4bf" />
              </div>
              <div>
                <p className="text-xs text-qil-muted">VaR (99%, 1-DAY)</p>
                <p className="kpi-value text-3xl font-bold text-qil-purple">-1.87%</p>
                <p className="text-xs text-qil-muted">vs benchmark -2.31%</p>
                <Sparkline data={sparkVar} color="#a78bfa" />
              </div>
              <div>
                <p className="text-xs text-qil-muted">AUM</p>
                <p className="kpi-value text-3xl font-bold text-qil-blue">{portfolio.aum}</p>
                <p className="text-xs text-qil-teal">{portfolio.aum_change} vs prior quarter</p>
              </div>
            </div>
          </div>
        </GlassCard>
        <p className="mt-3 text-center text-xs text-qil-muted">
          Demonstration preview — powered by real Python analytics pipeline
        </p>
      </section>
    </div>
  );
}
