"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  glow?: boolean;
  glowColor?: string;
  hover?: boolean;
  border?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({
  children,
  className,
  glow = false,
  glowColor = "rgba(99,102,241,0.2)",
  hover = false,
  border = true,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "relative rounded-2xl backdrop-blur-xl",
        "bg-gradient-to-br from-white/[0.06] to-white/[0.02]",
        border && "border border-white/[0.08]",
        hover && "cursor-pointer transition-all duration-300",
        className
      )}
      style={{
        boxShadow: glow
          ? `0 8px 32px rgba(0,0,0,0.4), 0 0 40px ${glowColor}, inset 0 1px 0 rgba(255,255,255,0.06)`
          : "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
      whileHover={
        hover
          ? {
              y: -2,
              boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 60px ${glowColor}, inset 0 1px 0 rgba(255,255,255,0.08)`,
            }
          : undefined
      }
      {...props}
    >
      {children}
    </motion.div>
  );
}
