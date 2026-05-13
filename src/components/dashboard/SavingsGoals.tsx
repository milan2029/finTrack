"use client";

import { motion } from "framer-motion";
import { Shield, Plane, Laptop, TrendingUp, Target, type LucideIcon } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { useFinanceStore } from "@/store/useFinanceStore";
import { formatCurrency, formatDate } from "@/lib/utils";

const goalIcons: Record<string, LucideIcon> = {
  shield: Shield,
  plane: Plane,
  laptop: Laptop,
  "trending-up": TrendingUp,
};

export function SavingsGoals() {
  const goals = useFinanceStore((s) => s.savingsGoals);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, type: "spring", damping: 25 }}
    >
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Savings Goals
            </h3>
            <p className="text-xs text-muted-2 mt-0.5">Track your progress</p>
          </div>
          <Target size={16} className="text-muted-2" />
        </div>

        <div className="space-y-4">
          {goals.map((goal, i) => {
            const Icon = goalIcons[goal.icon] || Target;
            const pct = Math.min((goal.current / goal.target) * 100, 100);
            const remaining = goal.target - goal.current;

            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.06, type: "spring", damping: 25 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${goal.color}20` }}
                  >
                    <Icon size={14} style={{ color: goal.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground truncate">
                        {goal.name}
                      </p>
                      <span className="text-xs font-bold text-foreground ml-2">
                        {pct.toFixed(0)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-0.5">
                      <p className="text-xs text-muted-2">
                        {formatCurrency(goal.current)} of {formatCurrency(goal.target)}
                      </p>
                      <p className="text-xs text-muted">
                        Due {formatDate(goal.deadline)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="ml-11">
                  <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${goal.color}, ${goal.color}aa)`,
                        boxShadow: `0 0 8px ${goal.color}60`,
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.3 + i * 0.06, duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>
    </motion.div>
  );
}
