"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { forwardRef, useState } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, iconRight, hint, className, ...props }, ref) => {
    const [focused, setFocused] = useState(false);

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-foreground-2">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-2 pointer-events-none">
              {icon}
            </div>
          )}
          <motion.div
            className={cn(
              "absolute inset-0 rounded-xl pointer-events-none",
              "transition-all duration-200"
            )}
            animate={{
              boxShadow: focused
                ? error
                  ? "0 0 0 2px rgba(244,63,94,0.4)"
                  : "0 0 0 2px rgba(99,102,241,0.4)"
                : "0 0 0 0px transparent",
            }}
          />
          <input
            ref={ref}
            className={cn(
              "w-full h-11 bg-surface-3 border rounded-xl",
              "text-foreground text-sm placeholder:text-muted",
              "transition-all duration-200 outline-none",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              icon ? "pl-10" : "pl-4",
              iconRight ? "pr-10" : "pr-4",
              error
                ? "border-rose-500/60"
                : "border-border-2 hover:border-border focus:border-accent/60",
              className
            )}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            {...props}
          />
          {iconRight && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-2">
              {iconRight}
            </div>
          )}
        </div>
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-xs text-rose-400"
            >
              {error}
            </motion.p>
          )}
          {hint && !error && (
            <p className="text-xs text-muted-2">{hint}</p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Input.displayName = "Input";
