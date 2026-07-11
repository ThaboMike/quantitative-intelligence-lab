import { ReactNode } from "react";
import clsx from "clsx";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  accent?: "blue" | "purple" | "teal" | "none";
}

export function GlassCard({ children, className, accent = "none" }: GlassCardProps) {
  return (
    <div
      className={clsx(
        "glass rounded-xl p-6 transition-all duration-200 hover:bg-white/[0.07]",
        accent === "blue" && "hover:border-qil-blue/30",
        accent === "purple" && "hover:border-qil-purple/30",
        accent === "teal" && "hover:border-qil-teal/30",
        className
      )}
    >
      {children}
    </div>
  );
}
