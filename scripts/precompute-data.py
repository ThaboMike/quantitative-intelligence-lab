#!/usr/bin/env python3
"""Precompute analytics data and export JSON for static site."""

import sys
from pathlib import Path

# Ensure packages are importable
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "packages" / "qil-core" / "src"))
sys.path.insert(0, str(ROOT / "packages" / "qil-analytics" / "src"))
sys.path.insert(0, str(ROOT / "packages" / "qil-scenarios" / "src"))

from qil_core.logging import setup_logging
from qil_analytics import export_portfolio_json, export_risk_json
from qil_scenarios import run_monte_carlo

logger = setup_logging("precompute")


def main() -> None:
    logger.info("Starting precompute pipeline...")
    portfolio_path = export_portfolio_json()
    risk_path = export_risk_json()
    logger.info("Exported portfolio → %s", portfolio_path)
    logger.info("Exported risk → %s", risk_path)

    # Export scenario summary
    from qil_core.paths import web_data_dir, ensure_dir
    import json

    mc = run_monte_carlo()
    scenario_path = ensure_dir(web_data_dir()) / "scenarios.json"
    scenario_path.write_text(json.dumps({"monte_carlo": mc}, indent=2))
    logger.info("Exported scenarios → %s", scenario_path)

    # Run project-level export scripts
    analytics_dir = ROOT / "projects" / "analytics"
    if analytics_dir.exists():
        for export_script in analytics_dir.glob("*/scripts/export_data.py"):
            logger.info("Running %s", export_script)
            import subprocess
            subprocess.run([sys.executable, str(export_script)], check=False)

    logger.info("Precompute complete.")


if __name__ == "__main__":
    main()
