"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useCssVar } from "@/lib/theme/useCssVar";

interface DataPoint {
  month: number;
  value: number;
}

interface PortfolioChartProps {
  data: DataPoint[];
  height?: number;
}

export function PortfolioChart({ data, height = 200 }: PortfolioChartProps) {
  const accent = useCssVar("--accent", "#2563eb");
  const textPrimary = useCssVar("--text-primary", "#0a0a0a");
  const bgElevated = useCssVar("--bg-elevated", "#ffffff");
  const hairline = useCssVar("--hairline", "rgba(10, 10, 10, 0.08)");

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="accentGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity={0.35} />
            <stop offset="100%" stopColor={accent} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="month" hide />
        <YAxis hide domain={["auto", "auto"]} />
        <Tooltip
          contentStyle={{
            background: bgElevated,
            border: `1px solid ${hairline}`,
            borderRadius: "8px",
            color: textPrimary,
          }}
          formatter={(value: number) => [value.toFixed(2), "Value"]}
        />
        <Area type="monotone" dataKey="value" stroke={accent} strokeWidth={2} fill="url(#accentGradient)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
