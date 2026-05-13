"use client";

import { motion } from "framer-motion";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/layout/PageTransition";
import { BudgetCard } from "@/components/budget/BudgetCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { CountUp } from "@/components/ui/CountUp";
import { useFinanceStore } from "@/store/useFinanceStore";
import { Target, AlertTriangle, CheckCircle, DollarSign, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function BudgetPage() {
  const { budgets } = useFinanceStore();

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const totalRemaining = totalBudget - totalSpent;
  const overallPct = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  const overBudgetCount = budgets.filter((b) => b.spent > b.limit).length;
  const nearLimitCount = budgets.filter(
    (b) => (b.spent / b.limit) * 100 >= 80 && b.spent <= b.limit
  ).length;
  const healthyCount = budgets.length - overBudgetCount - nearLimitCount;

  return (
    <PageTransition>
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Overview Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", damping: 25 }}
        >
          <GlassCard className="p-6 overflow-hidden" glow glowColor="rgba(99,102,241,0.15)">
            {/* Background gradient */}
            <div className="absolute inset-0 opacity-[0.06]"
              style={{ background: 'radial-gradient(circle at 20% 50%, #6366f1, transparent 60%), radial-gradient(circle at 80% 50%, #06b6d4, transparent 60%)' }}
            />
            <div className="relative">
              <div className="flex flex-col md:flex-row md:items-center gap-6 mb-6">
                <div className="flex-1">
                  <h2 className="text-sm font-medium text-muted-2 mb-1">Monthly Budget Overview</h2>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold text-foreground tabular-nums">
                      <CountUp end={totalSpent} isCurrency />
                    </span>
                    <span className="text-muted-2 text-sm">
                      of <CountUp end={totalBudget} isCurrency /> budget
                    </span>
                  </div>
                  <p className="text-sm text-muted-2 mt-1">
                    <span
                      className={cn(
                        "font-semibold",
                        totalRemaining < 0 ? "text-rose" : "text-emerald"
                      )}
                    >
                      {totalRemaining < 0 ? "-" : ""}
                      <CountUp end={Math.abs(totalRemaining)} isCurrency />
                    </span>{" "}
                    {totalRemaining < 0 ? "over budget" : "remaining this month"}
                  </p>
                </div>

                {/* Status badges */}
                <div className="flex items-center gap-3 flex-wrap">
                  {[
                    { label: "Healthy", count: healthyCount, color: "#10b981", Icon: CheckCircle },
                    { label: "Near Limit", count: nearLimitCount, color: "#f59e0b", Icon: AlertTriangle },
                    { label: "Over Budget", count: overBudgetCount, color: "#f43f5e", Icon: AlertTriangle },
                  ].map((item) => {
                    const Icon = item.Icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl border"
                        style={{
                          background: `${item.color}12`,
                          borderColor: `${item.color}30`,
                        }}
                      >
                        <Icon size={14} style={{ color: item.color }} />
                        <span className="text-xs font-semibold" style={{ color: item.color }}>
                          {item.count}
                        </span>
                        <span className="text-xs text-muted-2">{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Master progress bar */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-muted-2 font-medium">Overall Usage</span>
                  <span
                    className={cn(
                      "font-bold",
                      overallPct > 100 ? "text-rose" : overallPct >= 80 ? "text-amber" : "text-emerald"
                    )}
                  >
                    {overallPct.toFixed(1)}%
                  </span>
                </div>
                <div className="h-3 bg-surface-3 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full relative overflow-hidden"
                    style={{
                      background:
                        overallPct > 100
                          ? "linear-gradient(90deg, #f43f5e, #fb7185)"
                          : overallPct >= 80
                          ? "linear-gradient(90deg, #f59e0b, #fbbf24)"
                          : "linear-gradient(90deg, #6366f1, #8b5cf6)",
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(overallPct, 100)}%` }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 2, delay: 0.8, repeat: 0 }}
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Budget Cards Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Category Budgets</h2>
            <p className="text-xs text-muted-2 mt-0.5">{budgets.length} categories tracked</p>
          </div>
          <Button icon={<Plus size={16} />} variant="secondary" size="sm">
            Add Budget
          </Button>
        </div>

        {/* Budget Cards Grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {budgets.map((budget, i) => (
            <StaggerItem key={budget.id}>
              <BudgetCard budget={budget} index={i} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Monthly insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: "spring", damping: 25 }}
        >
          <GlassCard className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center">
                <Target size={16} className="text-accent-3" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Budget Tip</p>
                <p className="text-xs text-muted-2 mt-0.5">
                  Your entertainment budget is at 95% — consider reducing streaming subscriptions to save an extra{" "}
                  <span className="text-accent-3 font-medium">$40/month</span>.
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </PageTransition>
  );
}
