"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { CountUp } from "@/components/ui/CountUp";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: number;
  trend?: number;
  icon: React.ReactNode;
  color: string;
  glowColor?: string;
  isCurrency?: boolean;
  prefix?: string;
  suffix?: string;
  subtitle?: string;
  index?: number;
}

export function StatCard({
  title,
  value,
  trend,
  icon,
  color,
  glowColor,
  isCurrency = false,
  prefix = "",
  suffix = "",
  subtitle,
  index = 0,
}: StatCardProps) {
  const trendPositive = trend !== undefined && trend > 0;
  const trendNegative = trend !== undefined && trend < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        type: "spring",
        damping: 25,
        stiffness: 350,
      }}
    >
      <GlassCard
        className="p-5 overflow-hidden"
        hover
        glow
        glowColor={glowColor || color + "33"}
      >
        {/* Background gradient */}
        <div
          className="absolute inset-0 opacity-[0.04] rounded-2xl"
          style={{
            background: `radial-gradient(circle at 70% 30%, ${color}, transparent 70%)`,
          }}
        />

        <div className="relative flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-muted-2 mb-1">{title}</p>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-2xl font-bold text-foreground tabular-nums">
                <CountUp
                  end={value}
                  isCurrency={isCurrency}
                  prefix={prefix}
                  suffix={suffix}
                  decimals={isCurrency ? 2 : suffix === "%" ? 1 : 0}
                />
              </span>
            </div>
            {subtitle && (
              <p className="text-xs text-muted mt-1">{subtitle}</p>
            )}
            {trend !== undefined && (
              <div
                className={cn(
                  "flex items-center gap-1 mt-2 text-xs font-medium",
                  trendPositive ? "text-emerald" : trendNegative ? "text-rose" : "text-muted-2"
                )}
              >
                {trendPositive ? (
                  <TrendingUp size={12} />
                ) : trendNegative ? (
                  <TrendingDown size={12} />
                ) : (
                  <Minus size={12} />
                )}
                <span>
                  {trendPositive ? "+" : ""}
                  {trend.toFixed(1)}% vs last month
                </span>
              </div>
            )}
          </div>

          <motion.div
            className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: `${color}18`,
              boxShadow: `0 0 20px ${color}20`,
            }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", damping: 20 }}
          >
            <div style={{ color }}>{icon}</div>
          </motion.div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
