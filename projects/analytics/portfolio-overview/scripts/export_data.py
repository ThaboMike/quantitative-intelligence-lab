"""Export portfolio overview dashboard data."""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "packages" / "qil-analytics" / "src"))
sys.path.insert(0, str(ROOT / "packages" / "qil-core" / "src"))
sys.path.insert(0, str(ROOT / "projects" / "analytics" / "portfolio-overview" / "src"))

from qil_core.paths import web_data_dir, ensure_dir
from portfolio_overview.analytics import compute


def main() -> None:
    data = compute()
    out = ensure_dir(web_data_dir()) / "portfolio-overview.json"
    out.write_text(json.dumps(data, indent=2))
    print(f"Exported → {out}")


if __name__ == "__main__":
    main()
