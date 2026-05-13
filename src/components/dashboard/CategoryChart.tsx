"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { mockCategoryData } from "@/data/mockData";
import { formatCurrency } from "@/lib/utils";

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: { name: string; value: number; color: string } }> }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-surface-2/95 backdrop-blur-xl border border-border-2 rounded-xl px-3 py-2 shadow-glass">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
        <span className="text-xs font-medium text-foreground">{d.name}</span>
      </div>
      <p className="text-sm font-bold text-foreground mt-1">
        {formatCurrency(d.value)}
      </p>
    </div>
  );
}

export function CategoryChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, type: "spring", damping: 25 }}
    >
      <GlassCard className="p-6 h-full">
        <h3 className="text-base font-semibold text-foreground mb-1">
          Spending Categories
        </h3>
        <p className="text-xs text-muted-2 mb-4">January 2024</p>

        <div className="relative">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={mockCategoryData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {mockCategoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} opacity={0.9} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="text-xs text-muted-2">Total</p>
              <p className="text-lg font-bold text-foreground">$4,434</p>
            </div>
          </div>
        </div>

        <div className="space-y-2 mt-2">
          {mockCategoryData.slice(0, 5).map((cat) => (
            <div key={cat.name} className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: cat.color }}
              />
              <span className="text-xs text-foreground-2 flex-1">{cat.name}</span>
              <span className="text-xs font-medium text-foreground">
                {formatCurrency(cat.value)}
              </span>
              <span className="text-xs text-muted-2 w-10 text-right">
                {cat.percentage}%
              </span>
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
