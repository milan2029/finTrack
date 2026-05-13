"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Coffee,
  Car,
  Home,
  Film,
  Heart,
  Zap,
  TrendingUp,
  Plane,
  BookOpen,
  DollarSign,
  MoreHorizontal,
  type LucideIcon,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { useFinanceStore } from "@/store/useFinanceStore";
import { formatCurrency, getRelativeDate } from "@/lib/utils";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "@/data/mockData";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { TransactionCategory } from "@/types";

const categoryIcons: Record<TransactionCategory, LucideIcon> = {
  food: Coffee,
  transport: Car,
  shopping: ShoppingCart,
  entertainment: Film,
  health: Heart,
  housing: Home,
  income: DollarSign,
  investment: TrendingUp,
  education: BookOpen,
  utilities: Zap,
  travel: Plane,
  other: MoreHorizontal,
};

export function RecentTransactions() {
  const transactions = useFinanceStore((s) => s.transactions).slice(0, 8);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, type: "spring", damping: 25 }}
    >
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Recent Transactions
            </h3>
            <p className="text-xs text-muted-2 mt-0.5">Latest activity</p>
          </div>
          <Link href="/transactions">
            <motion.span
              className="text-xs font-medium text-accent-3 hover:text-accent cursor-pointer"
              whileHover={{ x: 2 }}
            >
              View all →
            </motion.span>
          </Link>
        </div>

        <div className="space-y-1">
          {transactions.map((tx, i) => {
            const Icon = categoryIcons[tx.category];
            const color = CATEGORY_COLORS[tx.category];
            const isIncome = tx.type === "income";

            return (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.04, type: "spring", damping: 25 }}
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/[0.03] transition-colors group cursor-pointer"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${color}18`,
                    boxShadow: `0 0 12px ${color}15`,
                  }}
                >
                  <Icon size={15} style={{ color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {tx.title}
                  </p>
                  <p className="text-xs text-muted-2 mt-0.5">
                    {tx.merchant && <span>{tx.merchant} · </span>}
                    {getRelativeDate(tx.date)}
                  </p>
                </div>

                <div className="text-right flex-shrink-0">
                  <p
                    className={cn(
                      "text-sm font-semibold tabular-nums",
                      isIncome ? "text-emerald" : "text-foreground"
                    )}
                  >
                    {isIncome ? "+" : ""}
                    {formatCurrency(Math.abs(tx.amount))}
                  </p>
                  <div className="flex justify-end mt-0.5">
                    <Badge
                      variant={
                        tx.category === "income"
                          ? "success"
                          : tx.category === "investment"
                          ? "purple"
                          : "default"
                      }
                      size="sm"
                    >
                      {CATEGORY_LABELS[tx.category]}
                    </Badge>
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
