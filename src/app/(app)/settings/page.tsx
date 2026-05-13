"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/layout/PageTransition";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { useUIStore } from "@/store/useUIStore";
import { mockUser } from "@/data/mockData";
import {
  User,
  Bell,
  Shield,
  Globe,
  Palette,
  CreditCard,
  LogOut,
  ChevronRight,
  Check,
  Smartphone,
  Mail,
  Lock,
  Zap,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const currencies = ["USD", "EUR", "GBP", "JPY", "CAD", "AUD"];

const notificationSettings = [
  { id: "weekly", label: "Weekly Summary", description: "Get a summary of your finances every week", enabled: true },
  { id: "budget", label: "Budget Alerts", description: "Notify when you're near your budget limit", enabled: true },
  { id: "large", label: "Large Transactions", description: "Alert for transactions over $500", enabled: true },
  { id: "goals", label: "Goal Updates", description: "Progress updates on your savings goals", enabled: false },
  { id: "tips", label: "Smart Tips", description: "AI-powered money-saving suggestions", enabled: false },
];

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <motion.button
      onClick={() => onChange(!enabled)}
      className={cn(
        "relative w-10 h-5.5 rounded-full transition-colors duration-200",
        enabled ? "bg-accent" : "bg-surface-3 border border-border-2"
      )}
      whileTap={{ scale: 0.92 }}
    >
      <motion.div
        className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow"
        animate={{ x: enabled ? 18 : 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 500 }}
      />
    </motion.button>
  );
}

export default function SettingsPage() {
  const [name, setName] = useState(mockUser.name);
  const [email, setEmail] = useState(mockUser.email);
  const [currency, setCurrency] = useState(mockUser.currency);
  const [notifications, setNotifications] = useState(notificationSettings);
  const [saving, setSaving] = useState(false);
  const { addToast } = useUIStore();

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    addToast({ type: "success", message: "Settings saved successfully" });
  };

  const toggleNotification = (id: string, value: boolean) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: value } : n))
    );
  };

  return (
    <PageTransition>
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", damping: 25 }}
        >
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-lg bg-accent/15 flex items-center justify-center">
                <User size={14} className="text-accent-3" />
              </div>
              <h2 className="text-base font-semibold text-foreground">Profile</h2>
            </div>

            {/* Avatar */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center text-white text-2xl font-bold shadow-accent">
                  {name.charAt(0)}
                </div>
                <motion.button
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-surface-3 border border-border-2 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <Palette size={12} className="text-muted-2" />
                </motion.button>
              </div>
              <div>
                <p className="text-base font-semibold text-foreground">{name}</p>
                <p className="text-xs text-muted-2">{email}</p>
                <Badge variant="purple" className="mt-1.5">Premium Plan</Badge>
              </div>
            </div>

            <div className="space-y-4">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                icon={<User size={14} />}
              />
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail size={14} />}
              />
            </div>
          </GlassCard>
        </motion.div>

        {/* Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, type: "spring", damping: 25 }}
        >
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-lg bg-cyan/15 flex items-center justify-center">
                <Globe size={14} className="text-cyan" />
              </div>
              <h2 className="text-base font-semibold text-foreground">Preferences</h2>
            </div>

            <div className="space-y-4">
              {/* Currency */}
              <div>
                <label className="text-sm font-medium text-foreground-2 block mb-2">Currency</label>
                <div className="grid grid-cols-3 gap-2">
                  {currencies.map((c) => (
                    <motion.button
                      key={c}
                      onClick={() => setCurrency(c)}
                      className={cn(
                        "py-2 px-3 rounded-xl border text-sm font-medium transition-all flex items-center justify-between",
                        currency === c
                          ? "bg-accent/15 border-accent/40 text-accent-3"
                          : "bg-surface-3 border-border-2 text-muted-2 hover:border-border hover:text-foreground"
                      )}
                      whileTap={{ scale: 0.96 }}
                    >
                      {c}
                      {currency === c && <Check size={12} />}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Theme */}
              <div>
                <label className="text-sm font-medium text-foreground-2 block mb-2">Theme</label>
                <div className="flex gap-2">
                  {["Dark", "System"].map((t) => (
                    <motion.button
                      key={t}
                      className={cn(
                        "flex-1 py-2 px-3 rounded-xl border text-sm font-medium transition-all",
                        t === "Dark"
                          ? "bg-accent/15 border-accent/40 text-accent-3"
                          : "bg-surface-3 border-border-2 text-muted-2"
                      )}
                      whileTap={{ scale: 0.97 }}
                    >
                      {t}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, type: "spring", damping: 25 }}
        >
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-lg bg-amber/15 flex items-center justify-center">
                <Bell size={14} className="text-amber" />
              </div>
              <h2 className="text-base font-semibold text-foreground">Notifications</h2>
            </div>

            <div className="space-y-4">
              {notifications.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-2 mt-0.5">{item.description}</p>
                  </div>
                  <Toggle
                    enabled={item.enabled}
                    onChange={(v) => toggleNotification(item.id, v)}
                  />
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, type: "spring", damping: 25 }}
        >
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-lg bg-emerald/15 flex items-center justify-center">
                <Shield size={14} className="text-emerald" />
              </div>
              <h2 className="text-base font-semibold text-foreground">Security</h2>
            </div>

            <div className="space-y-2">
              {[
                { icon: Lock, label: "Change Password", description: "Last changed 30 days ago" },
                { icon: Smartphone, label: "Two-Factor Authentication", description: "Not enabled", warning: true },
                { icon: CreditCard, label: "Connected Accounts", description: "2 accounts linked" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.label}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-colors group text-left"
                    whileHover={{ x: 2 }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-surface-3 flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-muted-2 group-hover:text-foreground transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                      <p className={cn("text-xs mt-0.5", item.warning ? "text-amber" : "text-muted-2")}>
                        {item.description}
                      </p>
                    </div>
                    <ChevronRight size={15} className="text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                );
              })}
            </div>
          </GlassCard>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, type: "spring", damping: 25 }}
          className="flex items-center gap-3"
        >
          <Button
            variant="ghost"
            size="md"
            icon={<LogOut size={16} />}
            className="text-muted-2 hover:text-rose hover:bg-rose/10"
          >
            Sign Out
          </Button>
          <div className="flex-1" />
          <Button
            variant="secondary"
            icon={<Trash2 size={16} />}
            className="text-rose border-rose/20 hover:bg-rose/10"
          >
            Delete Account
          </Button>
          <Button loading={saving} onClick={handleSave}>
            Save Changes
          </Button>
        </motion.div>
      </div>
    </PageTransition>
  );
}
