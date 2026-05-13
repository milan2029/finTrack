"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "glass";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

const variants = {
  primary:
    "bg-gradient-to-r from-accent to-accent-2 text-white shadow-accent hover:shadow-accent-lg",
  secondary:
    "bg-surface-3 text-foreground border border-border-2 hover:border-accent/50",
  ghost: "text-foreground-2 hover:text-foreground hover:bg-white/[0.05]",
  danger:
    "bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-rose hover:shadow-lg",
  glass:
    "bg-white/[0.05] backdrop-blur-xl border border-white/[0.08] text-foreground hover:bg-white/[0.1]",
};

const sizes = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  iconRight,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      className={cn(
        "relative inline-flex items-center justify-center font-medium rounded-xl",
        "transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 className="animate-spin" size={size === "sm" ? 14 : 16} />
      ) : (
        icon
      )}
      {children}
      {!loading && iconRight}
    </motion.button>
  );
}
