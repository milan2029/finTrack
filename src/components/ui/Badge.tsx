import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info" | "purple";
  size?: "sm" | "md";
  dot?: boolean;
  className?: string;
}

const variants = {
  default: "bg-white/[0.06] text-foreground-2 border-white/[0.08]",
  success: "bg-emerald/10 text-emerald border-emerald/20",
  warning: "bg-amber/10 text-amber border-amber/20",
  danger: "bg-rose/10 text-rose border-rose/20",
  info: "bg-cyan/10 text-cyan border-cyan/20",
  purple: "bg-accent/10 text-accent-3 border-accent/20",
};

const dotColors = {
  default: "bg-muted-2",
  success: "bg-emerald",
  warning: "bg-amber",
  danger: "bg-rose",
  info: "bg-cyan",
  purple: "bg-accent",
};

export function Badge({
  children,
  variant = "default",
  size = "sm",
  dot = false,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm",
        variants[variant],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            dotColors[variant]
          )}
        />
      )}
      {children}
    </span>
  );
}
