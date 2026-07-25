const ticker = [
  { label: "Global Equities", value: "+0.45%", positive: true },
  { label: "US 10Y Yield", value: "4.42%", positive: null },
  { label: "Brent Oil", value: "83.21", positive: null },
  { label: "VIX", value: "12.74", change: "-0.62", positive: false },
  { label: "USD Index", value: "104.21", change: "+0.15", positive: true },
];

export function Footer() {
  return (
    <footer className="glass border-t border-qil-hairline">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3 text-xs text-qil-muted">
        <div className="flex flex-wrap items-center gap-6">
          {ticker.map((item) => (
            <span key={item.label} className="flex items-center gap-1.5">
              <span>{item.label}</span>
              <span className="kpi-value text-qil-primary">{item.value}</span>
              {item.change && (
                <span
                  className={
                    item.positive === true
                      ? "text-qil-positive"
                      : item.positive === false
                        ? "text-qil-negative"
                        : ""
                  }
                >
                  {item.change}
                </span>
              )}
              {item.positive === true && !item.change && (
                <span className="text-qil-positive">{item.value}</span>
              )}
            </span>
          ))}
        </div>
        <span>As of May 16, 2024 4:00 PM ET</span>
      </div>
    </footer>
  );
}
