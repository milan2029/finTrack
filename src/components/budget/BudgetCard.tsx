"use client";

import { motion } from "framer-motion";
import { AlertTriangle, TrendingUp } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatCurrency } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/data/mockData";
import { cn } from "@/lib/utils";
import type { Budget } from "@/types";

interface BudgetCardProps {
  budget: Budget;
  index: number;
}

export function BudgetCard({ budget, index }: BudgetCardProps) {
  const pct = Math.min((budget.spent / budget.limit) * 100, 100);
  const remaining = budget.limit - budget.spent;
  const overBudget = budget.spent > budget.limit;
  const nearLimit = pct >= 80 && !overBudget;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, type: "spring", damping: 25 }}
    >
      <GlassCard className="p-5" hover>
        {/* Background */}
        <div
          className="absolute inset-0 opacity-[0.04] rounded-2xl"
          style={{
            background: `radial-gradient(circle at 80% 20%, ${budget.color}, transparent 70%)`,
          }}
        />

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-foreground">
                {CATEGORY_LABELS[budget.category]}
              </p>
              <p className="text-xs text-muted-2 mt-0.5">
                {formatCurrency(budget.spent)} spent of {formatCurrency(budget.limit)}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              {overBudget && (
                <AlertTriangle size={14} className="text-rose" />
              )}
              {nearLimit && (
                <AlertTriangle size={14} className="text-amber" />
              )}
              <span
                className={cn(
                  "text-sm font-bold",
                  overBudget
                    ? "text-rose"
                    : nearLimit
                    ? "text-amber"
                    : "text-foreground"
                )}
              >
                {pct.toFixed(0)}%
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-2 bg-surface-3 rounded-full overflow-hidden mb-3">
            <motion.div
              className="h-full rounded-full relative overflow-hidden"
              style={{
                background: overBudget
                  ? "linear-gradient(90deg, #f43f5e, #fb7185)"
                  : nearLimit
                  ? "linear-gradient(90deg, #f59e0b, #fbbf24)"
                  : `linear-gradient(90deg, ${budget.color}, ${budget.color}bb)`,
              }}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ delay: 0.3 + index * 0.07, duration: 1, ease: "easeOut" }}
            >
              {/* Shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 1.5, delay: 0.5 + index * 0.07, repeat: 0 }}
              />
            </motion.div>
          </div>

          <div className="flex items-center justify-between">
            <span
              className={cn(
                "text-xs font-medium",
                overBudget ? "text-rose" : nearLimit ? "text-amber" : "text-emerald"
              )}
            >
              {overBudget
                ? `${formatCurrency(Math.abs(remaining))} over budget`
                : nearLimit
                ? `${formatCurrency(remaining)} left (warning)`
                : `${formatCurrency(remaining)} remaining`}
            </span>

            {/* Mini circular indicator */}
            <svg width="28" height="28" viewBox="0 0 28 28" className="transform -rotate-90">
              <circle
                cx="14" cy="14" r="11"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="2.5"
              />
              <motion.circle
                cx="14" cy="14" r="11"
                fill="none"
                stroke={overBudget ? "#f43f5e" : nearLimit ? "#f59e0b" : budget.color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 11}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 11 }}
                animate={{
                  strokeDashoffset: 2 * Math.PI * 11 * (1 - pct / 100),
                }}
                transition={{ delay: 0.4 + index * 0.07, duration: 1, ease: "easeOut" }}
              />
            </svg>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
