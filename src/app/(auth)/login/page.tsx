"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Zap, ArrowRight, Eye, EyeOff } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-col items-center">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-2.5 mb-8"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center shadow-accent">
          <Zap size={20} className="text-white" />
        </div>
        <div>
          <p className="font-bold text-foreground text-lg leading-none">FinTrack</p>
          <p className="text-[10px] text-muted-2 tracking-widest uppercase">Premium</p>
        </div>
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="w-full max-w-md"
      >
        <GlassCard className="p-8" glow glowColor="rgba(99,102,241,0.12)">
          <div className="mb-7">
            <h1 className="text-2xl font-bold text-foreground mb-1.5">Welcome back</h1>
            <p className="text-sm text-foreground-2">Sign in to your FinTrack account</p>
          </div>

          {/* Social login */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { name: "Google", color: "#ea4335" },
              { name: "GitHub", color: "#6e5494" },
            ].map((provider) => (
              <motion.button
                key={provider.name}
                className="flex items-center justify-center gap-2 h-10 rounded-xl border border-border-2 bg-surface-3 text-sm font-medium text-foreground-2 hover:text-foreground hover:border-border hover:bg-white/[0.05] transition-all"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
              >
                <span
                  className="text-xs font-bold rounded w-4 h-4 flex items-center justify-center"
                  style={{ color: provider.color }}
                >
                  {provider.name === "Google" ? "G" : "⌥"}
                </span>
                {provider.name}
              </motion.button>
            ))}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted">or continue with email</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={14} />}
              required
            />
            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock size={14} />}
              iconRight={
                <motion.button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-muted hover:text-muted-2 transition-colors"
                  whileTap={{ scale: 0.9 }}
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </motion.button>
              }
              required
            />

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <motion.div
                  onClick={() => setRemember(!remember)}
                  className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                    remember ? "bg-accent border-accent" : "border-border-2 bg-surface-3"
                  }`}
                  whileTap={{ scale: 0.9 }}
                >
                  {remember && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 bg-white rounded-sm"
                    />
                  )}
                </motion.div>
                <span className="text-xs text-muted-2 group-hover:text-foreground transition-colors">
                  Remember me
                </span>
              </label>
              <Link href="#" className="text-xs text-accent-3 hover:text-accent transition-colors">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full mt-2"
              loading={loading}
              iconRight={!loading ? <ArrowRight size={16} /> : undefined}
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          {/* Sign up link */}
          <p className="text-center text-sm text-muted-2 mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-accent-3 font-medium hover:text-accent transition-colors">
              Create one →
            </Link>
          </p>
        </GlassCard>
      </motion.div>

      {/* Bottom note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-6 text-xs text-muted text-center max-w-sm"
      >
        By signing in, you agree to our Terms of Service and Privacy Policy.
        Your data is encrypted and never shared.
      </motion.p>
    </div>
  );
}
