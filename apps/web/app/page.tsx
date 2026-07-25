import Link from "next/link";
import { FileText, BarChart3, LayoutDashboard, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/layout/GlassCard";
import { PortfolioChart } from "@/components/charts/PortfolioChart";
import { Sparkline } from "@/components/charts/Sparkline";
import { getPortfolioData } from "@/lib/data/loaders";

const units = [
  {
    icon: FileText,
    title: "Research Lab",
    description:
      "Rigorous quantitative finance, econometrics, and macro-finance research for institutional investors.",
    href: "/research/",
    linkLabel: "Explore Research",
  },
  {
    icon: BarChart3,
    title: "Scenario Intelligence",
    description:
      "Forecasting, Monte Carlo simulation, stress testing, and climate scenarios for risk-aware decision making.",
    href: "/scenarios/",
    linkLabel: "Explore Scenarios",
  },
  {
    icon: LayoutDashboard,
    title: "Analytics Platform",
    description:
      "Interactive dashboards, risk engines, and portfolio analytics productizing research IP.",
    href: "/analytics/",
    linkLabel: "Explore Analytics",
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
            <Link href="/research/" className="glass-btn glass-btn-accent inline-flex items-center gap-2">
              <FileText className="h-4 w-4" />
              View Research
            </Link>
            <Link href="/demos/portfolio/" className="glass-btn inline-flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Explore Demos
            </Link>
          </div>
        </div>
        <div className="relative mt-12 flex-1 lg:mt-0">
          <div className="absolute inset-0 rounded-full bg-qil-accent-glow blur-3xl" />
          <div className="relative h-64 rounded-2xl border border-qil-hairline bg-qil-card lg:h-80" />
        </div>
      </section>

      {/* Business unit cards */}
      <section className="grid gap-6 py-12 md:grid-cols-3">
        {units.map((unit) => (
          <GlassCard key={unit.title} className="flex flex-col">
            <unit.icon className="mb-4 h-8 w-8 text-qil-accent" />
            <h3 className="mb-2 text-lg font-semibold">{unit.title}</h3>
            <p className="mb-6 flex-1 text-sm text-qil-muted">{unit.description}</p>
            <Link
              href={unit.href}
              className="inline-flex items-center gap-1 text-sm font-medium text-qil-accent hover:underline"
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
            <div className="border-b border-qil-hairline p-6 lg:col-span-2 lg:border-b-0 lg:border-r">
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
                        i === 0 ? "bg-qil-accent-soft text-qil-primary" : "text-qil-muted"
                      }`}
                    >
                      {item}
                    </div>
                  )
                )}
              </nav>
            </div>

            {/* Chart */}
            <div className="border-b border-qil-hairline p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-widest text-qil-muted">
                    PORTFOLIO PERFORMANCE (NET)
                  </h4>
                  <p className="text-xs text-qil-muted">Trailing ~2 years, S&P 500 factor-based example</p>
                </div>
                <div className="flex gap-1 text-xs">
                  {["1M", "3M", "YTD", "1Y", "3Y", "5Y", "10Y", "All"].map((t) => (
                    <span
                      key={t}
                      className={`rounded px-2 py-1 ${
                        t === "1Y" ? "bg-qil-accent-soft text-qil-primary" : "text-qil-muted"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <PortfolioChart data={portfolio.performance} height={220} />
              <p className="mt-2 text-right">
                <span className="kpi-value text-2xl font-semibold text-qil-primary">
                  {portfolio.current_value.toFixed(2)}
                </span>
              </p>
            </div>

            {/* KPIs */}
            <div className="space-y-6 p-6 lg:col-span-3">
              <div>
                <p className="text-xs text-qil-muted">Sharpe Ratio (annualized)</p>
                <p className="kpi-value text-3xl font-bold text-qil-accent">{portfolio.sharpe_ratio}</p>
                <p className="text-xs text-qil-muted">vs benchmark {portfolio.sharpe_benchmark}</p>
                <Sparkline data={sparkSharpe} colorVar="--accent" />
              </div>
              <div>
                <p className="text-xs text-qil-muted">VaR (99%, 1-DAY)</p>
                <p className="kpi-value text-3xl font-bold text-qil-negative">-1.87%</p>
                <p className="text-xs text-qil-muted">vs benchmark -2.31%</p>
                <Sparkline data={sparkVar} colorVar="--negative" />
              </div>
              <div>
                <p className="text-xs text-qil-muted">AUM</p>
                <p className="kpi-value text-3xl font-bold text-qil-primary">{portfolio.aum}</p>
                <p className="text-xs text-qil-positive">{portfolio.aum_change} vs prior quarter</p>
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
