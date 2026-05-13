"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layout/PageTransition";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { useFinanceStore } from "@/store/useFinanceStore";
import { Plus, TrendingUp, TrendingDown, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { InvestmentType } from "@/types";

const TYPE_LABELS: Record<InvestmentType, string> = {
  stocks: "Stocks",
  bonds: "Bonds",
  mutual_funds: "Mutual Funds",
  etfs: "ETFs",
  fixed_deposits: "Fixed Deposits",
  crypto: "Crypto",
  other: "Other",
};

export default function InvestmentsPage() {
  const { investments, addInvestment, deleteInvestment } = useFinanceStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date: "", assetName: "", type: "stocks" as InvestmentType, amountInvested: "", currentValue: "" });

  const totalInvested = investments.reduce((s, i) => s + i.amountInvested, 0);
  const totalCurrent = investments.reduce((s, i) => s + i.currentValue, 0);
  const totalGain = totalCurrent - totalInvested;
  const totalGainPct = totalInvested > 0 ? (totalGain / totalInvested) * 100 : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.date || !form.assetName || !form.amountInvested || !form.currentValue) return;
    addInvestment({ date: form.date, assetName: form.assetName, type: form.type, amountInvested: Number(form.amountInvested), currentValue: Number(form.currentValue) });
    setForm({ date: "", assetName: "", type: "stocks", amountInvested: "", currentValue: "" });
    setShowForm(false);
  };

  return (
    <PageTransition>
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Total Invested", value: totalInvested, color: "#6366f1" },
            { label: "Current Value", value: totalCurrent, color: "#10b981" },
            { label: "Total Gain/Loss", value: totalGain, color: totalGain >= 0 ? "#10b981" : "#f43f5e" },
          ].map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, type: "spring", damping: 25 }}>
              <GlassCard className="p-5" glow glowColor={`${item.color}20`}>
                <p className="text-xs text-muted-2 font-medium">{item.label}</p>
                <p className="text-xl font-bold text-foreground tabular-nums mt-1">
                  <CountUp end={item.value} isCurrency />
                </p>
                {item.label === "Total Gain/Loss" && (
                  <p className={cn("text-xs font-semibold mt-0.5", totalGain >= 0 ? "text-emerald" : "text-rose")}>
                    {totalGainPct >= 0 ? "+" : ""}{totalGainPct.toFixed(2)}%
                  </p>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Investments</h2>
            <p className="text-xs text-muted-2 mt-0.5">{investments.length} assets tracked</p>
          </div>
          <Button icon={<Plus size={16} />} onClick={() => setShowForm(!showForm)}>Add Investment</Button>
        </div>

        {/* Add Form */}
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
            <GlassCard className="p-5">
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground" required />
                <input placeholder="Asset Name" value={form.assetName} onChange={(e) => setForm({ ...form, assetName: e.target.value })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground" required />
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as InvestmentType })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground">
                  {Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
                <input type="number" placeholder="Amount Invested" value={form.amountInvested} onChange={(e) => setForm({ ...form, amountInvested: e.target.value })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground" required />
                <input type="number" placeholder="Current Value" value={form.currentValue} onChange={(e) => setForm({ ...form, currentValue: e.target.value })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground" required />
                <div className="sm:col-span-2 lg:col-span-5 flex justify-end">
                  <Button type="submit">Save</Button>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        )}

        {/* Table */}
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-2">
                  <th className="text-left px-4 py-3 font-medium">Date</th>
                  <th className="text-left px-4 py-3 font-medium">Asset Name</th>
                  <th className="text-left px-4 py-3 font-medium">Type</th>
                  <th className="text-right px-4 py-3 font-medium">Invested</th>
                  <th className="text-right px-4 py-3 font-medium">Current Value</th>
                  <th className="text-right px-4 py-3 font-medium">Gain/Loss</th>
                  <th className="text-right px-4 py-3 font-medium">Gain/Loss %</th>
                  <th className="text-right px-4 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {investments.map((inv) => {
                  const gain = inv.currentValue - inv.amountInvested;
                  const gainPct = inv.amountInvested > 0 ? (gain / inv.amountInvested) * 100 : 0;
                  return (
                    <tr key={inv.id} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3 text-muted-2">{inv.date}</td>
                      <td className="px-4 py-3 font-medium text-foreground">{inv.assetName}</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-md bg-accent/10 text-accent-3 text-xs font-medium">{TYPE_LABELS[inv.type]}</span></td>
                      <td className="px-4 py-3 text-right tabular-nums">${inv.amountInvested.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right tabular-nums">${inv.currentValue.toLocaleString()}</td>
                      <td className={cn("px-4 py-3 text-right tabular-nums font-medium", gain >= 0 ? "text-emerald" : "text-rose")}>
                        <span className="inline-flex items-center gap-1">
                          {gain >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                          {gain >= 0 ? "+" : ""}${Math.abs(gain).toLocaleString()}
                        </span>
                      </td>
                      <td className={cn("px-4 py-3 text-right tabular-nums font-medium", gainPct >= 0 ? "text-emerald" : "text-rose")}>
                        {gainPct >= 0 ? "+" : ""}{gainPct.toFixed(2)}%
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => deleteInvestment(inv.id)} className="text-muted-2 hover:text-rose transition-colors"><Trash2 size={14} /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
