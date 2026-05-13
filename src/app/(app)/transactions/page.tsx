"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { TransactionList } from "@/components/transactions/TransactionList";
import { TransactionModal } from "@/components/transactions/TransactionModal";
import { Button } from "@/components/ui/Button";
import { useFinanceStore } from "@/store/useFinanceStore";
import { GlassCard } from "@/components/ui/GlassCard";
import { CountUp } from "@/components/ui/CountUp";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, ArrowLeftRight } from "lucide-react";

export default function TransactionsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const { getTotalIncome, getTotalExpenses, transactions } = useFinanceStore();

  const income = getTotalIncome();
  const expenses = getTotalExpenses();
  const net = income - expenses;

  return (
    <PageTransition>
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              label: "Total Income",
              value: income,
              icon: TrendingUp,
              color: "#10b981",
              trend: "+8.2% vs last month",
            },
            {
              label: "Total Expenses",
              value: expenses,
              icon: TrendingDown,
              color: "#f43f5e",
              trend: "-3.1% vs last month",
            },
            {
              label: "Net Cash Flow",
              value: net,
              icon: ArrowLeftRight,
              color: "#6366f1",
              trend: `${transactions.length} transactions`,
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, type: "spring", damping: 25 }}
              >
                <GlassCard className="p-5" glow glowColor={`${item.color}20`}>
                  <div
                    className="absolute inset-0 rounded-2xl opacity-[0.04]"
                    style={{
                      background: `radial-gradient(circle at 70% 30%, ${item.color}, transparent 70%)`,
                    }}
                  />
                  <div className="relative flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${item.color}18` }}
                    >
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-2 font-medium">{item.label}</p>
                      <p className="text-xl font-bold text-foreground tabular-nums">
                        <CountUp end={item.value} isCurrency />
                      </p>
                      <p className="text-xs text-muted mt-0.5">{item.trend}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Transaction List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, type: "spring", damping: 25 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                All Transactions
              </h2>
              <p className="text-xs text-muted-2 mt-0.5">
                {transactions.length} records
              </p>
            </div>
            <Button
              icon={<Plus size={16} />}
              onClick={() => setModalOpen(true)}
            >
              Add Transaction
            </Button>
          </div>
          <TransactionList />
        </motion.div>
      </div>

      <TransactionModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </PageTransition>
  );
}
