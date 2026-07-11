"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface DataPoint {
  month: number;
  value: number;
}

interface PortfolioChartProps {
  data: DataPoint[];
  height?: number;
}

export function PortfolioChart({ data, height = 200 }: PortfolioChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="tealGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#2dd4bf" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="month" hide />
        <YAxis hide domain={["auto", "auto"]} />
        <Tooltip
          contentStyle={{
            background: "rgba(10, 14, 26, 0.9)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "8px",
            color: "#f1f5f9",
          }}
          formatter={(value: number) => [value.toFixed(2), "Value"]}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke="#2dd4bf"
          strokeWidth={2}
          fill="url(#tealGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
