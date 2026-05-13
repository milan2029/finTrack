export type TransactionCategory =
  | "food"
  | "transport"
  | "shopping"
  | "entertainment"
  | "health"
  | "housing"
  | "income"
  | "investment"
  | "education"
  | "utilities"
  | "travel"
  | "other";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
  description?: string;
  merchant?: string;
  icon?: string;
}

export interface Budget {
  id: string;
  category: TransactionCategory;
  limit: number;
  spent: number;
  color: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  current: number;
  deadline: string;
  color: string;
  icon: string;
}

export type InvestmentType = "stocks" | "bonds" | "mutual_funds" | "etfs" | "fixed_deposits" | "crypto" | "other";

export interface Investment {
  id: string;
  date: string;
  assetName: string;
  type: InvestmentType;
  amountInvested: number;
  currentValue: number;
}

export interface NetWorthEntry {
  id: string;
  date: string;
  assets: number;
  liabilities: number;
}

export interface ChartDataPoint {
  month: string;
  income: number;
  expense: number;
  savings: number;
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
  percentage: number;
}

export interface Insight {
  id: string;
  type: "warning" | "success" | "info" | "tip";
  title: string;
  description: string;
  value?: string;
  trend?: "up" | "down" | "neutral";
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
  currency: string;
  plan: "free" | "pro" | "premium";
}
