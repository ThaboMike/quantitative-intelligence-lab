"use client";

import { Line, LineChart, ResponsiveContainer } from "recharts";
import { useCssVar } from "@/lib/theme/useCssVar";

interface SparklineProps {
  data: { v: number }[];
  colorVar?: "--accent" | "--positive" | "--negative";
  height?: number;
}

export function Sparkline({ data, colorVar = "--accent", height = 32 }: SparklineProps) {
  const color = useCssVar(colorVar, "#2563eb");

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <Line type="monotone" dataKey="v" stroke={color} strokeWidth={1.5} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
