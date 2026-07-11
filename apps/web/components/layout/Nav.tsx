import Link from "next/link";
import { User } from "lucide-react";

const navItems = [
  { href: "/research/", label: "Research" },
  { href: "/scenarios/", label: "Scenarios" },
  { href: "/analytics/", label: "Analytics" },
  { href: "/insights/", label: "Insights" },
  { href: "/about/", label: "About" },
];

export function Nav() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <header className="glass-nav fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href={`${base}/`} className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-qil-blue to-qil-purple text-lg font-bold">
            Q
          </div>
          <span className="text-sm font-semibold tracking-tight md:text-base">
            Quantitative Intelligence Lab
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={`${base}${item.href}`}
              className="text-sm text-qil-muted transition-colors hover:text-qil-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button className="glass flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-qil-muted transition-colors hover:text-qil-primary">
          <User className="h-4 w-4" />
          <span className="hidden sm:inline">Client Login</span>
        </button>
      </div>
    </header>
  );
}
