import portfolioData from "@/public/data/portfolio.json";

export interface PortfolioData {
  title: string;
  aum: string;
  aum_change: string;
  sharpe_ratio: number;
  sharpe_benchmark: number;
  performance: { month: number; value: number }[];
  current_value: number;
}

export function getPortfolioData(): PortfolioData {
  return portfolioData as PortfolioData;
}

export async function loadPortfolioData(): Promise<PortfolioData> {
  return getPortfolioData();
}
