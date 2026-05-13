"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, Lightbulb, AlertTriangle, CheckCircle, Info } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { mockInsights } from "@/data/mockData";
import { cn } from "@/lib/utils";

const insightConfig = {
  success: {
    icon: CheckCircle,
    color: "#10b981",
    bg: "bg-emerald/10",
    border: "border-emerald/20",
  },
  warning: {
    icon: AlertTriangle,
    color: "#f59e0b",
    bg: "bg-amber/10",
    border: "border-amber/20",
  },
  tip: {
    icon: Lightbulb,
    color: "#6366f1",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
  info: {
    icon: Info,
    color: "#06b6d4",
    bg: "bg-cyan/10",
    border: "border-cyan/20",
  },
};

export function InsightsPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, type: "spring", damping: 25 }}
    >
      <GlassCard className="p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-7 h-7 rounded-lg bg-accent/15 flex items-center justify-center">
            <Lightbulb size={14} className="text-accent-3" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Smart Insights
            </h3>
          </div>
        </div>

        <div className="space-y-3">
          {mockInsights.map((insight, i) => {
            const config = insightConfig[insight.type];
            const Icon = config.icon;
            const TrendIcon =
              insight.trend === "up"
                ? TrendingUp
                : insight.trend === "down"
                ? TrendingDown
                : Minus;

            return (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.1 + i * 0.07,
                  type: "spring",
                  damping: 25,
                }}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-xl border",
                  config.bg,
                  config.border
                )}
              >
                <Icon size={16} style={{ color: config.color }} className="mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {insight.title}
                    </p>
                    {insight.value && (
                      <div className="flex items-center gap-1">
                        <TrendIcon size={12} style={{ color: config.color }} />
                        <span
                          className="text-xs font-bold"
                          style={{ color: config.color }}
                        >
                          {insight.value}
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-muted-2 mt-0.5 leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>
    </motion.div>
  );
}
