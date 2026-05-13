"use client";

import { motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { ToastContainer } from "@/components/ui/Toast";
import { useUIStore } from "@/store/useUIStore";

export function AppShell({ children }: { children: React.ReactNode }) {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);

  return (
    <div className="min-h-screen bg-background">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-accent/[0.04] blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-cyan/[0.03] blur-[100px]" />
      </div>

      <Sidebar />

      <motion.div
        className="flex flex-col min-h-screen relative"
        animate={{ marginLeft: sidebarOpen ? 240 : 72 }}
        transition={{ type: "spring", damping: 28, stiffness: 350 }}
      >
        <Header />
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {children}
        </main>
      </motion.div>

      <ToastContainer />
    </div>
  );
}
