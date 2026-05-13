"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const colors = {
  success: "border-emerald/30 bg-emerald/10 text-emerald",
  error: "border-rose/30 bg-rose/10 text-rose",
  info: "border-accent/30 bg-accent/10 text-accent-3",
  warning: "border-amber/30 bg-amber/10 text-amber",
};

function ToastItem({ id, type, message }: { id: string; type: keyof typeof icons; message: string }) {
  const removeToast = useUIStore((s) => s.removeToast);
  const Icon = icons[type];

  useEffect(() => {
    const t = setTimeout(() => removeToast(id), 4000);
    return () => clearTimeout(t);
  }, [id, removeToast]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, x: 100 }}
      transition={{ type: "spring", damping: 25, stiffness: 350 }}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl min-w-[300px]",
        "bg-surface-2/90 shadow-glass",
        colors[type]
      )}
    >
      <Icon size={18} className="flex-shrink-0" />
      <p className="text-sm font-medium text-foreground flex-1">{message}</p>
      <button
        onClick={() => removeToast(id)}
        className="text-muted-2 hover:text-foreground transition-colors"
      >
        <X size={14} />
      </button>
    </motion.div>
  );
}

export function ToastContainer() {
  const toasts = useUIStore((s) => s.toasts);

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} {...toast} />
        ))}
      </AnimatePresence>
    </div>
  );
}
