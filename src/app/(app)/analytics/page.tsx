"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/layout/PageTransition";
import { GlassCard } from "@/components/ui/GlassCard";
import { CountUp } from "@/components/ui/CountUp";
import { useFinanceStore } from "@/store/useFinanceStore";
import { mockChartData, mockCategoryData, CATEGORY_COLORS, CATEGORY_LABELS } from "@/data/mockData";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart as PieIcon,
  BarChart2,
  Activity,
} from "lucide-react";

const tabs = [
  { id: "overview", label: "Overview", icon: Activity },
  { id: "income", label: "Income", icon: TrendingUp },
  { id: "expenses", label: "Expenses", icon: TrendingDown },
  { id: "categories", label: "Categories", icon: PieIcon },
];

function CustomTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface-2/95 backdrop-blur-xl border border-border-2 rounded-xl p-3 shadow-glass">
      <p className="text-xs text-muted-2 mb-2 font-medium">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-foreground-2 capitalize">{entry.name}</span>
          <span className="font-semibold text-foreground ml-auto pl-4">
            {formatCurrency(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

const monthlyData = mockChartData;

const weeklyData = [
  { day: "Mon", income: 1200, expense: 340 },
  { day: "Tue", income: 450, expense: 220 },
  { day: "Wed", income: 800, expense: 480 },
  { day: "Thu", income: 650, expense: 390 },
  { day: "Fri", income: 2100, expense: 640 },
  { day: "Sat", income: 380, expense: 820 },
  { day: "Sun", income: 200, expense: 290 },
];

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const { getTotalIncome, getTotalExpenses, getTotalBalance, getSavingsRate } =
    useFinanceStore();

  const income = getTotalIncome();
  const expenses = getTotalExpenses();
  const balance = getTotalBalance();
  const savingsRate = getSavingsRate();

  const kpis = [
    { label: "Net Worth", value: balance, icon: DollarSign, color: "#6366f1", trend: 12.4 },
    { label: "Total Income", value: income, icon: TrendingUp, color: "#10b981", trend: 8.2 },
    { label: "Total Expenses", value: expenses, icon: TrendingDown, color: "#f43f5e", trend: -3.1 },
    { label: "Savings Rate", value: savingsRate, icon: BarChart2, color: "#06b6d4", trend: 5.7, suffix: "%" },
  ];

  return (
    <PageTransition>
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* KPI Grid */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, type: "spring", damping: 25 }}
              >
                <GlassCard className="p-5" glow glowColor={`${kpi.color}20`} hover>
                  <div
                    className="absolute inset-0 opacity-[0.04] rounded-2xl"
                    style={{ background: `radial-gradient(circle at 70% 30%, ${kpi.color}, transparent 70%)` }}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-medium text-muted-2">{kpi.label}</p>
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{ background: `${kpi.color}18` }}
                      >
                        <Icon size={15} style={{ color: kpi.color }} />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-foreground tabular-nums">
                      <CountUp
                        end={kpi.value}
                        isCurrency={!kpi.suffix}
                        suffix={kpi.suffix}
                        decimals={kpi.suffix ? 1 : undefined}
                      />
                    </p>
                    <div
                      className={cn(
                        "flex items-center gap-1 mt-2 text-xs font-medium",
                        kpi.trend > 0 ? "text-emerald" : "text-rose"
                      )}
                    >
                      {kpi.trend > 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                      <span>{kpi.trend > 0 ? "+" : ""}{kpi.trend.toFixed(1)}% vs last month</span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 p-1 bg-surface-2 border border-border rounded-xl w-fit">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  activeTab === tab.id
                    ? "text-foreground"
                    : "text-muted-2 hover:text-foreground"
                )}
                whileTap={{ scale: 0.97 }}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="analytics-tab-bg"
                    className="absolute inset-0 bg-surface-3 border border-border-2 rounded-lg"
                    transition={{ type: "spring", damping: 28, stiffness: 400 }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <Icon size={14} />
                  <span className="hidden sm:block">{tab.label}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {activeTab === "overview" && (
              <StaggerContainer className="space-y-4">
                <StaggerItem>
                  <GlassCard className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-base font-semibold text-foreground">6-Month Overview</h3>
                        <p className="text-xs text-muted-2 mt-0.5">Income, expenses and savings trend</p>
                      </div>
                      <div className="flex items-center gap-4">
                        {[
                          { label: "Income", color: "#10b981" },
                          { label: "Expense", color: "#f43f5e" },
                          { label: "Savings", color: "#6366f1" },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                            <span className="text-xs text-muted-2">{item.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={monthlyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="ig2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="eg2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="sg2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                        <XAxis dataKey="month" tick={{ fill: "#4a4a6a", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: "#4a4a6a", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                        <Tooltip content={<CustomTooltip />} />
                        <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} fill="url(#ig2)" dot={false} activeDot={{ r: 4, fill: "#10b981", strokeWidth: 0 }} />
                        <Area type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={2} fill="url(#eg2)" dot={false} activeDot={{ r: 4, fill: "#f43f5e", strokeWidth: 0 }} />
                        <Area type="monotone" dataKey="savings" stroke="#6366f1" strokeWidth={2} fill="url(#sg2)" dot={false} activeDot={{ r: 4, fill: "#6366f1", strokeWidth: 0 }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </GlassCard>
                </StaggerItem>

                <StaggerItem>
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                    {/* Weekly Bar Chart */}
                    <GlassCard className="p-6">
                      <h3 className="text-base font-semibold text-foreground mb-1">This Week</h3>
                      <p className="text-xs text-muted-2 mb-5">Daily income vs expenses</p>
                      <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={weeklyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                          <XAxis dataKey="day" tick={{ fill: "#4a4a6a", fontSize: 11 }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fill: "#4a4a6a", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                          <Tooltip content={<CustomTooltip />} />
                          <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} fillOpacity={0.85} />
                          <Bar dataKey="expense" fill="#f43f5e" radius={[4, 4, 0, 0]} fillOpacity={0.85} />
                        </BarChart>
                      </ResponsiveContainer>
                    </GlassCard>

                    {/* Spending by Category Pie */}
                    <GlassCard className="p-6">
                      <h3 className="text-base font-semibold text-foreground mb-1">Spending Distribution</h3>
                      <p className="text-xs text-muted-2 mb-5">This month by category</p>
                      <div className="flex items-center gap-4">
                        <div className="relative flex-shrink-0">
                          <ResponsiveContainer width={160} height={160}>
                            <PieChart>
                              <Pie data={mockCategoryData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value" stroke="none">
                                {mockCategoryData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} opacity={0.9} />
                                ))}
                              </Pie>
                              <Tooltip content={({ active, payload }) => {
                                if (!active || !payload?.length) return null;
                                const d = payload[0].payload;
                                return (
                                  <div className="bg-surface-2/95 backdrop-blur-xl border border-border-2 rounded-xl px-3 py-2 text-xs">
                                    <p className="font-semibold text-foreground">{d.name}</p>
                                    <p className="text-muted-2">{formatCurrency(d.value)}</p>
                                  </div>
                                );
                              }} />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                        <div className="flex-1 space-y-2">
                          {mockCategoryData.slice(0, 5).map((cat) => (
                            <div key={cat.name} className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                              <span className="text-xs text-foreground-2 flex-1">{cat.name}</span>
                              <span className="text-xs font-medium text-muted-2">{cat.percentage}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </GlassCard>
                  </div>
                </StaggerItem>
              </StaggerContainer>
            )}

            {activeTab === "income" && (
              <GlassCard className="p-6">
                <h3 className="text-base font-semibold text-foreground mb-1">Income Analysis</h3>
                <p className="text-xs text-muted-2 mb-6">Monthly income breakdown over 6 months</p>
                <ResponsiveContainer width="100%" height={320}>
                  <AreaChart data={monthlyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="incomeOnly" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: "#4a4a6a", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#4a4a6a", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2.5} fill="url(#incomeOnly)" dot={{ fill: "#10b981", strokeWidth: 0, r: 4 }} activeDot={{ r: 6, fill: "#10b981", strokeWidth: 0 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </GlassCard>
            )}

            {activeTab === "expenses" && (
              <GlassCard className="p-6">
                <h3 className="text-base font-semibold text-foreground mb-1">Expense Analysis</h3>
                <p className="text-xs text-muted-2 mb-6">Monthly expense trends over 6 months</p>
                <ResponsiveContainer width="100%" height={320}>
                  <AreaChart data={monthlyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="expenseOnly" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: "#4a4a6a", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#4a4a6a", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={2.5} fill="url(#expenseOnly)" dot={{ fill: "#f43f5e", strokeWidth: 0, r: 4 }} activeDot={{ r: 6, fill: "#f43f5e", strokeWidth: 0 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </GlassCard>
            )}

            {activeTab === "categories" && (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <GlassCard className="p-6">
                  <h3 className="text-base font-semibold text-foreground mb-1">Category Breakdown</h3>
                  <p className="text-xs text-muted-2 mb-5">Spending by category this month</p>
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={mockCategoryData} layout="vertical" margin={{ top: 0, right: 10, left: 40, bottom: 0 }}>
                      <XAxis type="number" tick={{ fill: "#4a4a6a", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                      <YAxis dataKey="name" type="category" tick={{ fill: "#6a6a8a", fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
                      <Tooltip content={({ active, payload }) => {
                        if (!active || !payload?.length) return null;
                        const d = payload[0];
                        return (
                          <div className="bg-surface-2/95 backdrop-blur-xl border border-border-2 rounded-xl px-3 py-2 text-xs">
                            <p className="font-semibold text-foreground">{formatCurrency(d.value as number)}</p>
                          </div>
                        );
                      }} />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                        {mockCategoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.85} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </GlassCard>

                <GlassCard className="p-6">
                  <h3 className="text-base font-semibold text-foreground mb-1">Top Categories</h3>
                  <p className="text-xs text-muted-2 mb-5">Highest spending areas</p>
                  <div className="space-y-3">
                    {mockCategoryData.map((cat, i) => (
                      <motion.div
                        key={cat.name}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06, type: "spring", damping: 25 }}
                        className="flex items-center gap-3"
                      >
                        <span className="text-xs text-muted-2 w-4 text-right">{i + 1}</span>
                        <div
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ background: cat.color }}
                        />
                        <span className="text-sm text-foreground flex-1">{cat.name}</span>
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-1.5 bg-surface-3 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ background: cat.color }}
                              initial={{ width: 0 }}
                              animate={{ width: `${cat.percentage}%` }}
                              transition={{ delay: 0.3 + i * 0.06, duration: 0.8 }}
                            />
                          </div>
                          <span className="text-xs font-medium text-foreground w-12 text-right">
                            {formatCurrency(cat.value)}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
