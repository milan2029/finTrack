"use client";

import { motion } from "framer-motion";
import { Bell, Search, Menu, TrendingUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { mockUser } from "@/data/mockData";
import { useUIStore } from "@/store/useUIStore";
import { Badge } from "@/components/ui/Badge";
import { useState } from "react";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": { title: "Dashboard", subtitle: "Your financial overview" },
  "/transactions": { title: "Transactions", subtitle: "Track your spending" },
  "/budget": { title: "Budget Planner", subtitle: "Manage your budgets" },
  "/analytics": { title: "Analytics", subtitle: "Deep insights" },
  "/settings": { title: "Settings", subtitle: "Customize your experience" },
};

export function Header() {
  const pathname = usePathname();
  const { setSidebarOpen, sidebarOpen } = useUIStore();
  const page = pageTitles[pathname] || { title: "FinTrack", subtitle: "" };
  const [searchFocus, setSearchFocus] = useState(false);

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-border bg-background/80 backdrop-blur-xl gap-4">
      {/* Left */}
      <div className="flex items-center gap-4">
        <motion.button
          className="p-2 rounded-lg text-muted-2 hover:text-foreground hover:bg-white/[0.05] lg:hidden transition-colors"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          whileTap={{ scale: 0.92 }}
        >
          <Menu size={18} />
        </motion.button>

        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <h1 className="text-lg font-bold text-foreground leading-tight">
            {page.title}
          </h1>
          <p className="text-xs text-muted-2 hidden sm:block">{page.subtitle}</p>
        </motion.div>
      </div>

      {/* Search */}
      <motion.div
        className="relative hidden md:flex items-center gap-2 max-w-xs w-full"
        animate={{ width: searchFocus ? 320 : 240 }}
        transition={{ type: "spring", damping: 28, stiffness: 400 }}
      >
        <Search size={15} className="absolute left-3 text-muted pointer-events-none" />
        <input
          className="w-full h-9 bg-surface-3 border border-border-2 rounded-xl pl-9 pr-4 text-sm text-foreground placeholder:text-muted outline-none focus:border-accent/50 transition-colors"
          placeholder="Search transactions..."
          onFocus={() => setSearchFocus(true)}
          onBlur={() => setSearchFocus(false)}
        />
      </motion.div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <motion.button
          className="relative p-2 rounded-xl text-muted-2 hover:text-foreground hover:bg-white/[0.05] transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
        </motion.button>

        <div className="flex items-center gap-2.5 pl-2 border-l border-border ml-1">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center text-white text-xs font-bold">
            {mockUser.name.charAt(0)}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-foreground leading-tight">
              {mockUser.name.split(" ")[0]}
            </p>
            <Badge variant="purple" size="sm">Premium</Badge>
          </div>
        </div>
      </div>
    </header>
  );
}
