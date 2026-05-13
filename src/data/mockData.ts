import type {
  Transaction,
  Budget,
  SavingsGoal,
  ChartDataPoint,
  CategoryData,
  Insight,
  User,
  Investment,
  NetWorthEntry,
} from "@/types";

export const mockUser: User = {
  name: "Alex Morgan",
  email: "alex@fintrack.io",
  currency: "USD",
  plan: "premium",
};

export const mockTransactions: Transaction[] = [
  { id: "1", title: "Salary Deposit", amount: 8500, type: "income", category: "income", date: "2024-01-31", merchant: "Acme Corp" },
  { id: "2", title: "Whole Foods Market", amount: -127.43, type: "expense", category: "food", date: "2024-01-30", merchant: "Whole Foods" },
  { id: "3", title: "Uber Eats", amount: -34.50, type: "expense", category: "food", date: "2024-01-30", merchant: "Uber Eats" },
  { id: "4", title: "Netflix Premium", amount: -22.99, type: "expense", category: "entertainment", date: "2024-01-29", merchant: "Netflix" },
  { id: "5", title: "Apple Music", amount: -10.99, type: "expense", category: "entertainment", date: "2024-01-29", merchant: "Apple" },
  { id: "6", title: "Gym Membership", amount: -49.99, type: "expense", category: "health", date: "2024-01-28", merchant: "Equinox" },
  { id: "7", title: "Freelance Project", amount: 2200, type: "income", category: "income", date: "2024-01-27", merchant: "Client Co" },
  { id: "8", title: "Amazon Purchase", amount: -89.99, type: "expense", category: "shopping", date: "2024-01-26", merchant: "Amazon" },
  { id: "9", title: "Starbucks Coffee", amount: -6.75, type: "expense", category: "food", date: "2024-01-25", merchant: "Starbucks" },
  { id: "10", title: "Spotify Premium", amount: -9.99, type: "expense", category: "entertainment", date: "2024-01-25", merchant: "Spotify" },
  { id: "11", title: "Monthly Rent", amount: -2800, type: "expense", category: "housing", date: "2024-01-24", merchant: "Landlord LLC" },
  { id: "12", title: "Electric Bill", amount: -94.20, type: "expense", category: "utilities", date: "2024-01-23", merchant: "ConEd" },
  { id: "13", title: "Dividend Payment", amount: 340, type: "income", category: "investment", date: "2024-01-22", merchant: "Vanguard" },
  { id: "14", title: "Delta Airlines", amount: -520, type: "expense", category: "travel", date: "2024-01-21", merchant: "Delta" },
  { id: "15", title: "Chipotle", amount: -14.75, type: "expense", category: "food", date: "2024-01-20", merchant: "Chipotle" },
  { id: "16", title: "Apple Store", amount: -199, type: "expense", category: "shopping", date: "2024-01-19", merchant: "Apple" },
  { id: "17", title: "Pharmacy CVS", amount: -23.45, type: "expense", category: "health", date: "2024-01-18", merchant: "CVS" },
  { id: "18", title: "Coursera Course", amount: -49, type: "expense", category: "education", date: "2024-01-17", merchant: "Coursera" },
  { id: "19", title: "Lyft Ride", amount: -18.30, type: "expense", category: "transport", date: "2024-01-16", merchant: "Lyft" },
  { id: "20", title: "Investment Return", amount: 1200, type: "income", category: "investment", date: "2024-01-15", merchant: "Robinhood" },
];

export const mockBudgets: Budget[] = [
  { id: "1", category: "food", limit: 600, spent: 428, color: "#f59e0b" },
  { id: "2", category: "entertainment", limit: 150, spent: 143, color: "#8b5cf6" },
  { id: "3", category: "shopping", limit: 400, spent: 289, color: "#06b6d4" },
  { id: "4", category: "transport", limit: 200, spent: 87, color: "#10b981" },
  { id: "5", category: "health", limit: 250, spent: 73, color: "#f43f5e" },
  { id: "6", category: "utilities", limit: 300, spent: 94, color: "#6366f1" },
  { id: "7", category: "travel", limit: 1000, spent: 520, color: "#ec4899" },
];

export const mockSavingsGoals: SavingsGoal[] = [
  { id: "1", name: "Emergency Fund", target: 15000, current: 9200, deadline: "2024-06-30", color: "#6366f1", icon: "shield" },
  { id: "2", name: "Dream Vacation", target: 5000, current: 3750, deadline: "2024-08-15", color: "#06b6d4", icon: "plane" },
  { id: "3", name: "New MacBook Pro", target: 3500, current: 2800, deadline: "2024-03-31", color: "#10b981", icon: "laptop" },
  { id: "4", name: "Investment Portfolio", target: 50000, current: 28400, deadline: "2025-01-01", color: "#f59e0b", icon: "trending-up" },
];

export const mockChartData: ChartDataPoint[] = [
  { month: "Aug", income: 9200, expense: 5800, savings: 3400 },
  { month: "Sep", income: 8900, expense: 6200, savings: 2700 },
  { month: "Oct", income: 10200, expense: 5400, savings: 4800 },
  { month: "Nov", income: 9800, expense: 7100, savings: 2700 },
  { month: "Dec", income: 11500, expense: 8200, savings: 3300 },
  { month: "Jan", income: 12040, expense: 6440, savings: 5600 },
];

export const mockCategoryData: CategoryData[] = [
  { name: "Housing", value: 2800, color: "#6366f1", percentage: 43.5 },
  { name: "Food", value: 428, color: "#f59e0b", percentage: 6.6 },
  { name: "Entertainment", value: 143, color: "#8b5cf6", percentage: 2.2 },
  { name: "Shopping", value: 289, color: "#06b6d4", percentage: 4.5 },
  { name: "Transport", value: 87, color: "#10b981", percentage: 1.3 },
  { name: "Health", value: 73, color: "#f43f5e", percentage: 1.1 },
  { name: "Utilities", value: 94, color: "#ec4899", percentage: 1.5 },
  { name: "Travel", value: 520, color: "#f97316", percentage: 8.1 },
];

export const mockInsights: Insight[] = [
  {
    id: "1",
    type: "success",
    title: "Savings Up 18%",
    description: "Great job! Your savings rate increased compared to last month.",
    value: "+$840",
    trend: "up",
  },
  {
    id: "2",
    type: "warning",
    title: "Entertainment Near Limit",
    description: "You've used 95% of your entertainment budget this month.",
    value: "95%",
    trend: "up",
  },
  {
    id: "3",
    type: "tip",
    title: "Investment Opportunity",
    description: "You have $2,400 idle cash. Consider moving it to savings.",
    value: "$2,400",
    trend: "neutral",
  },
  {
    id: "4",
    type: "info",
    title: "Spending Trend",
    description: "Your food spending is 12% lower than your 3-month average.",
    value: "-12%",
    trend: "down",
  },
];

export const CATEGORY_COLORS: Record<string, string> = {
  food: "#f59e0b",
  transport: "#10b981",
  shopping: "#06b6d4",
  entertainment: "#8b5cf6",
  health: "#f43f5e",
  housing: "#6366f1",
  income: "#10b981",
  investment: "#a78bfa",
  education: "#ec4899",
  utilities: "#f97316",
  travel: "#14b8a6",
  other: "#6b7280",
};

export const CATEGORY_LABELS: Record<string, string> = {
  food: "Food & Dining",
  transport: "Transport",
  shopping: "Shopping",
  entertainment: "Entertainment",
  health: "Health",
  housing: "Housing",
  income: "Income",
  investment: "Investment",
  education: "Education",
  utilities: "Utilities",
  travel: "Travel",
  other: "Other",
};

export const mockInvestments: Investment[] = [
  { id: "1", date: "2024-01-15", assetName: "Apple Inc.", type: "stocks", amountInvested: 5000, currentValue: 5800 },
  { id: "2", date: "2024-01-10", assetName: "Vanguard Total Bond", type: "bonds", amountInvested: 3000, currentValue: 3090 },
  { id: "3", date: "2023-12-01", assetName: "Fidelity 500 Index", type: "mutual_funds", amountInvested: 10000, currentValue: 11200 },
  { id: "4", date: "2024-01-20", assetName: "SPDR S&P 500 ETF", type: "etfs", amountInvested: 8000, currentValue: 8640 },
  { id: "5", date: "2023-06-15", assetName: "SBI Fixed Deposit", type: "fixed_deposits", amountInvested: 15000, currentValue: 15750 },
  { id: "6", date: "2024-01-05", assetName: "Tesla Inc.", type: "stocks", amountInvested: 4000, currentValue: 3600 },
];

export const mockNetWorthEntries: NetWorthEntry[] = [
  { id: "1", date: "2024-01-31", assets: 85000, liabilities: 32000 },
  { id: "2", date: "2023-12-31", assets: 80000, liabilities: 33500 },
  { id: "3", date: "2023-11-30", assets: 76000, liabilities: 34000 },
  { id: "4", date: "2023-10-31", assets: 72000, liabilities: 35000 },
  { id: "5", date: "2023-09-30", assets: 69000, liabilities: 35500 },
];
