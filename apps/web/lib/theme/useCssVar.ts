"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

/**
 * Resolves a CSS custom property (e.g. "--accent") from the document root
 * so chart libraries that need a literal color string stay in sync with
 * the active light/dark theme instead of hardcoding a single palette.
 */
export function useCssVar(name: string, fallback: string): string {
  const { resolvedTheme } = useTheme();
  const [value, setValue] = useState(fallback);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const computed = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    if (computed) setValue(computed);
  }, [name, resolvedTheme]);

  return value;
}
