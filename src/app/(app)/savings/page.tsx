"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layout/PageTransition";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { useFinanceStore } from "@/store/useFinanceStore";
import { Plus, Trash2, Target } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SavingsPage() {
  const { savingsGoals, addSavingsGoal, deleteSavingsGoal, updateSavingsGoal } = useFinanceStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", target: "", current: "", deadline: "", color: "#6366f1", icon: "target" });

  const totalTarget = savingsGoals.reduce((s, g) => s + g.target, 0);
  const totalCurrent = savingsGoals.reduce((s, g) => s + g.current, 0);
  const overallProgress = totalTarget > 0 ? (totalCurrent / totalTarget) * 100 : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.target || !form.current || !form.deadline) return;
    addSavingsGoal({ name: form.name, target: Number(form.target), current: Number(form.current), deadline: form.deadline, color: form.color, icon: form.icon });
    setForm({ name: "", target: "", current: "", deadline: "", color: "#6366f1", icon: "target" });
    setShowForm(false);
  };

  return (
    <PageTransition>
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Total Target", value: totalTarget, color: "#6366f1" },
            { label: "Total Saved", value: totalCurrent, color: "#10b981" },
            { label: "Overall Progress", value: overallProgress, color: "#f59e0b", isPct: true },
          ].map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, type: "spring", damping: 25 }}>
              <GlassCard className="p-5" glow glowColor={`${item.color}20`}>
                <p className="text-xs text-muted-2 font-medium">{item.label}</p>
                <p className="text-xl font-bold text-foreground tabular-nums mt-1">
                  {item.isPct ? `${item.value.toFixed(1)}%` : <CountUp end={item.value} isCurrency />}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Savings Goals</h2>
            <p className="text-xs text-muted-2 mt-0.5">{savingsGoals.length} goals tracked</p>
          </div>
          <Button icon={<Plus size={16} />} onClick={() => setShowForm(!showForm)}>Add Goal</Button>
        </div>

        {/* Add Form */}
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
            <GlassCard className="p-5">
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input placeholder="Goal Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground" required />
                <input type="number" placeholder="Target Amount" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground" required />
                <input type="number" placeholder="Current Amount" value={form.current} onChange={(e) => setForm({ ...form, current: e.target.value })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground" required />
                <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground" required />
                <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
                  <Button type="submit">Save</Button>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        )}

        {/* Goals Table */}
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-2">
                  <th className="text-left px-4 py-3 font-medium">Goal Name</th>
                  <th className="text-right px-4 py-3 font-medium">Target</th>
                  <th className="text-right px-4 py-3 font-medium">Current</th>
                  <th className="text-left px-4 py-3 font-medium">Progress</th>
                  <th className="text-left px-4 py-3 font-medium">Deadline</th>
                  <th className="text-right px-4 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {savingsGoals.map((goal) => {
                  const progress = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;
                  return (
                    <tr key={goal.id} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${goal.color}20` }}>
                            <Target size={14} style={{ color: goal.color }} />
                          </div>
                          <span className="font-medium text-foreground">{goal.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">${goal.target.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right tabular-nums">${goal.current.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 min-w-[140px]">
                          <div className="flex-1 h-2 bg-surface-3 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ background: goal.color }}
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(progress, 100)}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                            />
                          </div>
                          <span className={cn("text-xs font-semibold tabular-nums", progress >= 100 ? "text-emerald" : "text-muted-2")}>
                            {progress.toFixed(1)}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-2">{goal.deadline}</td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => deleteSavingsGoal(goal.id)} className="text-muted-2 hover:text-rose transition-colors"><Trash2 size={14} /></button>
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
