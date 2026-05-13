"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Trash2,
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
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useFinanceStore } from "@/store/useFinanceStore";
import { useUIStore } from "@/store/useUIStore";
import { formatCurrency, getRelativeDate } from "@/lib/utils";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "@/data/mockData";
import { cn } from "@/lib/utils";
import type { TransactionCategory, TransactionType } from "@/types";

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

const filterTypes: { label: string; value: TransactionType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Income", value: "income" },
  { label: "Expenses", value: "expense" },
];

export function TransactionList() {
  const { transactions, deleteTransaction } = useFinanceStore();
  const addToast = useUIStore((s) => s.addToast);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<TransactionType | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<TransactionCategory | "all">("all");

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      const matchType = filter === "all" || tx.type === filter;
      const matchCat = categoryFilter === "all" || tx.category === categoryFilter;
      const matchSearch =
        !search ||
        tx.title.toLowerCase().includes(search.toLowerCase()) ||
        (tx.merchant?.toLowerCase().includes(search.toLowerCase()) ?? false);
      return matchType && matchCat && matchSearch;
    });
  }, [transactions, filter, categoryFilter, search]);

  const handleDelete = (id: string, title: string) => {
    deleteTransaction(id);
    addToast({ type: "info", message: `"${title}" deleted` });
  };

  return (
    <GlassCard className="overflow-hidden">
      {/* Filters */}
      <div className="p-4 border-b border-border space-y-3">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
            <input
              className="w-full h-9 bg-surface-3 border border-border-2 rounded-xl pl-9 pr-4 text-sm text-foreground placeholder:text-muted outline-none focus:border-accent/50 transition-colors"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="glass" size="sm" icon={<SlidersHorizontal size={14} />}>
            Filter
          </Button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {filterTypes.map((f) => (
            <motion.button
              key={f.value}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors",
                filter === f.value
                  ? "bg-accent/20 text-accent-3 border border-accent/30"
                  : "bg-surface-3 text-muted-2 hover:text-foreground border border-border-2"
              )}
              onClick={() => setFilter(f.value)}
              whileTap={{ scale: 0.95 }}
            >
              {f.label}
            </motion.button>
          ))}
          <div className="w-px h-4 bg-border mx-1 flex-shrink-0" />
          {(Object.entries(CATEGORY_LABELS) as [TransactionCategory, string][])
            .slice(0, 6)
            .map(([key, label]) => (
              <motion.button
                key={key}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border",
                  categoryFilter === key
                    ? "text-foreground"
                    : "bg-surface-3 text-muted-2 hover:text-foreground border-border-2"
                )}
                style={
                  categoryFilter === key
                    ? {
                        background: `${CATEGORY_COLORS[key]}20`,
                        borderColor: `${CATEGORY_COLORS[key]}40`,
                        color: CATEGORY_COLORS[key],
                      }
                    : {}
                }
                onClick={() =>
                  setCategoryFilter(categoryFilter === key ? "all" : key)
                }
                whileTap={{ scale: 0.95 }}
              >
                {label}
              </motion.button>
            ))}
        </div>
      </div>

      {/* List */}
      <div className="divide-y divide-border/50">
        <AnimatePresence initial={false}>
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16 gap-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-surface-3 flex items-center justify-center">
                <Search size={20} className="text-muted" />
              </div>
              <p className="text-sm text-muted-2">No transactions found</p>
            </motion.div>
          ) : (
            filtered.map((tx, i) => {
              const Icon = categoryIcons[tx.category];
              const color = CATEGORY_COLORS[tx.category];
              const isIncome = tx.type === "income";

              return (
                <motion.div
                  key={tx.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0 }}
                  transition={{ delay: i * 0.02, type: "spring", damping: 25 }}
                  className="flex items-center gap-4 px-4 py-3 hover:bg-white/[0.02] transition-colors group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${color}18` }}
                  >
                    <Icon size={16} style={{ color }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{tx.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      {tx.merchant && (
                        <span className="text-xs text-muted-2">{tx.merchant}</span>
                      )}
                      <span className="text-xs text-muted">{getRelativeDate(tx.date)}</span>
                    </div>
                  </div>

                  <Badge variant="default" size="sm">
                    {CATEGORY_LABELS[tx.category]}
                  </Badge>

                  <p
                    className={cn(
                      "text-sm font-bold tabular-nums w-24 text-right",
                      isIncome ? "text-emerald" : "text-foreground"
                    )}
                  >
                    {isIncome ? "+" : ""}
                    {formatCurrency(Math.abs(tx.amount))}
                  </p>

                  <motion.button
                    className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-muted hover:text-rose hover:bg-rose/10 transition-all"
                    onClick={() => handleDelete(tx.id, tx.title)}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Trash2 size={14} />
                  </motion.button>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
}
