import { ReactNode } from "react";
import clsx from "clsx";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
  return <div className={clsx("glass rounded-xl p-6 transition-all duration-200", className)}>{children}</div>;
}
