"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useFinanceStore } from "@/store/useFinanceStore";
import { useUIStore } from "@/store/useUIStore";
import { CATEGORY_LABELS, CATEGORY_COLORS } from "@/data/mockData";
import type { TransactionCategory, TransactionType } from "@/types";
import { cn } from "@/lib/utils";
import { PlusCircle, MinusCircle } from "lucide-react";

const categories = Object.entries(CATEGORY_LABELS).filter(
  ([key]) => key !== "income"
) as [TransactionCategory, string][];

interface TransactionModalProps {
  open: boolean;
  onClose: () => void;
}

export function TransactionModal({ open, onClose }: TransactionModalProps) {
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const addToast = useUIStore((s) => s.addToast);

  const [type, setType] = useState<TransactionType>("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<TransactionCategory>("food");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [merchant, setMerchant] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));

    addTransaction({
      title,
      amount: type === "expense" ? -Math.abs(parseFloat(amount)) : Math.abs(parseFloat(amount)),
      type,
      category: type === "income" ? "income" : category,
      date,
      merchant: merchant || undefined,
    });

    addToast({
      type: "success",
      message: `${type === "income" ? "Income" : "Expense"} added successfully`,
    });

    setLoading(false);
    setTitle("");
    setAmount("");
    setMerchant("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add Transaction"
      description="Record a new income or expense"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Type toggle */}
        <div className="flex gap-2 p-1 bg-surface-3 rounded-xl">
          {(["expense", "income"] as TransactionType[]).map((t) => (
            <motion.button
              key={t}
              type="button"
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors capitalize",
                type === t
                  ? t === "expense"
                    ? "bg-rose/20 text-rose"
                    : "bg-emerald/20 text-emerald"
                  : "text-muted-2 hover:text-foreground"
              )}
              onClick={() => setType(t)}
              whileTap={{ scale: 0.97 }}
            >
              {t === "expense" ? <MinusCircle size={15} /> : <PlusCircle size={15} />}
              {t}
            </motion.button>
          ))}
        </div>

        <Input
          label="Title"
          placeholder="e.g. Coffee, Salary..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <Input
          label="Amount"
          type="number"
          placeholder="0.00"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          icon={<span className="text-xs font-medium">$</span>}
        />

        <Input
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {type === "expense" && (
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground-2">Category</label>
            <div className="grid grid-cols-3 gap-1.5 max-h-40 overflow-y-auto pr-1">
              {categories.map(([key, label]) => (
                <motion.button
                  key={key}
                  type="button"
                  className={cn(
                    "px-2 py-1.5 rounded-lg text-xs font-medium border transition-all text-left",
                    category === key
                      ? "border-transparent text-foreground"
                      : "border-border-2 text-muted-2 hover:text-foreground hover:border-border"
                  )}
                  style={
                    category === key
                      ? {
                          background: `${CATEGORY_COLORS[key]}20`,
                          borderColor: `${CATEGORY_COLORS[key]}40`,
                          color: CATEGORY_COLORS[key],
                        }
                      : {}
                  }
                  onClick={() => setCategory(key)}
                  whileTap={{ scale: 0.95 }}
                >
                  {label}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        <Input
          label="Merchant (optional)"
          placeholder="e.g. Starbucks, Amazon..."
          value={merchant}
          onChange={(e) => setMerchant(e.target.value)}
        />

        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="ghost"
            className="flex-1"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant={type === "expense" ? "danger" : "primary"}
            className="flex-1"
            loading={loading}
          >
            Add {type}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
