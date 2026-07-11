import { GlassCard } from "@/components/layout/GlassCard";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold">About</h1>
      <GlassCard className="max-w-3xl">
        <p className="mb-4 text-qil-muted">
          The Quantitative Intelligence Lab is an AI-native research and analytics
          venture serving institutional investors, pension funds, banks, insurers,
          and development finance institutions.
        </p>
        <p className="mb-4 text-qil-muted">
          Our core principle: research creates IP, analytics productizes IP, and
          advisory monetizes IP.
        </p>
        <p className="text-sm text-qil-muted">
          This showcase demonstrates institutional-grade quantitative capabilities
          — from econometric research to interactive risk analytics.
        </p>
      </GlassCard>
    </div>
  );
}
