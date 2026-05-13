"use client";

import dynamic from "next/dynamic";
import { DollarSign, TrendingUp, TrendingDown, Percent } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/layout/PageTransition";
import { StatCard } from "@/components/dashboard/StatCard";
import { SpendingChart } from "@/components/dashboard/SpendingChart";
import { CategoryChart } from "@/components/dashboard/CategoryChart";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { SavingsGoals } from "@/components/dashboard/SavingsGoals";
import { InsightsPanel } from "@/components/dashboard/InsightsPanel";
import { useFinanceStore } from "@/store/useFinanceStore";

const DashboardOrbs = dynamic(
  () => import("@/components/three/DashboardOrbs").then((m) => m.DashboardOrbs),
  { ssr: false }
);

export default function DashboardPage() {
  const { getTotalBalance, getTotalIncome, getTotalExpenses, getSavingsRate } =
    useFinanceStore();

  const balance = getTotalBalance();
  const income = getTotalIncome();
  const expenses = getTotalExpenses();
  const savingsRate = getSavingsRate();

  return (
    <PageTransition>
      {/* Ambient 3D orbs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <DashboardOrbs />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto">
        <StaggerContainer className="space-y-6">
          {/* Stat Cards */}
          <StaggerItem>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard
                title="Total Balance"
                value={balance}
                icon={<DollarSign size={18} />}
                color="#6366f1"
                isCurrency
                trend={12.4}
                subtitle="All accounts"
                index={0}
              />
              <StatCard
                title="Monthly Income"
                value={income}
                icon={<TrendingUp size={18} />}
                color="#10b981"
                isCurrency
                trend={8.2}
                subtitle="This month"
                index={1}
              />
              <StatCard
                title="Monthly Expenses"
                value={expenses}
                icon={<TrendingDown size={18} />}
                color="#f43f5e"
                isCurrency
                trend={-3.1}
                subtitle="This month"
                index={2}
              />
              <StatCard
                title="Savings Rate"
                value={savingsRate}
                icon={<Percent size={18} />}
                color="#06b6d4"
                suffix="%"
                trend={5.7}
                subtitle="Of total income"
                index={3}
              />
            </div>
          </StaggerItem>

          {/* Charts Row */}
          <StaggerItem>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
              <div className="xl:col-span-2">
                <SpendingChart />
              </div>
              <div>
                <CategoryChart />
              </div>
            </div>
          </StaggerItem>

          {/* Transactions + Goals Row */}
          <StaggerItem>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              <RecentTransactions />
              <SavingsGoals />
            </div>
          </StaggerItem>

          {/* Insights */}
          <StaggerItem>
            <InsightsPanel />
          </StaggerItem>
        </StaggerContainer>
      </div>
    </PageTransition>
  );
}
