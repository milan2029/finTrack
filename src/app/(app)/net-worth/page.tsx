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

export default function NetWorthPage() {
  const { netWorthEntries, addNetWorthEntry, deleteNetWorthEntry } = useFinanceStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date: "", assets: "", liabilities: "" });

  const sorted = [...netWorthEntries].sort((a, b) => b.date.localeCompare(a.date));
  const latest = sorted[0];
  const previous = sorted[1];
  const currentNetWorth = latest ? latest.assets - latest.liabilities : 0;
  const previousNetWorth = previous ? previous.assets - previous.liabilities : 0;
  const gain = currentNetWorth - previousNetWorth;
  const gainPct = previousNetWorth !== 0 ? (gain / Math.abs(previousNetWorth)) * 100 : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.date || !form.assets || !form.liabilities) return;
    addNetWorthEntry({ date: form.date, assets: Number(form.assets), liabilities: Number(form.liabilities) });
    setForm({ date: "", assets: "", liabilities: "" });
    setShowForm(false);
  };

  return (
    <PageTransition>
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Net Worth", value: currentNetWorth, color: "#6366f1" },
            { label: "Total Assets", value: latest?.assets ?? 0, color: "#10b981" },
            { label: "Total Liabilities", value: latest?.liabilities ?? 0, color: "#f43f5e" },
          ].map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, type: "spring", damping: 25 }}>
              <GlassCard className="p-5" glow glowColor={`${item.color}20`}>
                <p className="text-xs text-muted-2 font-medium">{item.label}</p>
                <p className="text-xl font-bold text-foreground tabular-nums mt-1">
                  <CountUp end={item.value} isCurrency />
                </p>
                {item.label === "Net Worth" && previous && (
                  <p className={cn("text-xs font-semibold mt-0.5 inline-flex items-center gap-1", gain >= 0 ? "text-emerald" : "text-rose")}>
                    {gain >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {gain >= 0 ? "+" : ""}{gainPct.toFixed(2)}% vs previous
                  </p>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Net Worth History</h2>
            <p className="text-xs text-muted-2 mt-0.5">{netWorthEntries.length} entries</p>
          </div>
          <Button icon={<Plus size={16} />} onClick={() => setShowForm(!showForm)}>Add Entry</Button>
        </div>

        {/* Add Form */}
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
            <GlassCard className="p-5">
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground" required />
                <input type="number" placeholder="Total Assets" value={form.assets} onChange={(e) => setForm({ ...form, assets: e.target.value })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground" required />
                <input type="number" placeholder="Total Liabilities" value={form.liabilities} onChange={(e) => setForm({ ...form, liabilities: e.target.value })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground" required />
                <div className="sm:col-span-3 flex justify-end">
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
                  <th className="text-right px-4 py-3 font-medium">Assets</th>
                  <th className="text-right px-4 py-3 font-medium">Liabilities</th>
                  <th className="text-right px-4 py-3 font-medium">Net Worth</th>
                  <th className="text-right px-4 py-3 font-medium">Gain/Loss</th>
                  <th className="text-right px-4 py-3 font-medium">Gain/Loss %</th>
                  <th className="text-right px-4 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((entry, idx) => {
                  const nw = entry.assets - entry.liabilities;
                  const prev = sorted[idx + 1];
                  const prevNw = prev ? prev.assets - prev.liabilities : null;
                  const entryGain = prevNw !== null ? nw - prevNw : null;
                  const entryGainPct = prevNw !== null && prevNw !== 0 ? ((nw - prevNw) / Math.abs(prevNw)) * 100 : null;
                  return (
                    <tr key={entry.id} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3 text-muted-2">{entry.date}</td>
                      <td className="px-4 py-3 text-right tabular-nums text-emerald">${entry.assets.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right tabular-nums text-rose">${entry.liabilities.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right tabular-nums font-medium text-foreground">${nw.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        {entryGain !== null ? (
                          <span className={cn("inline-flex items-center gap-1 font-medium", entryGain >= 0 ? "text-emerald" : "text-rose")}>
                            {entryGain >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                            {entryGain >= 0 ? "+" : ""}${Math.abs(entryGain).toLocaleString()}
                          </span>
                        ) : <span className="text-muted-2">—</span>}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        {entryGainPct !== null ? (
                          <span className={cn("font-medium", entryGainPct >= 0 ? "text-emerald" : "text-rose")}>
                            {entryGainPct >= 0 ? "+" : ""}{entryGainPct.toFixed(2)}%
                          </span>
                        ) : <span className="text-muted-2">—</span>}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => deleteNetWorthEntry(entry.id)} className="text-muted-2 hover:text-rose transition-colors"><Trash2 size={14} /></button>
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
