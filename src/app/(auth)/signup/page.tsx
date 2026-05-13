"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Zap, ArrowRight, Eye, EyeOff, Check, Shield } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

function getPasswordStrength(password: string): {
  score: number;
  label: string;
  color: string;
} {
  if (!password) return { score: 0, label: "", color: "" };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score, label: "Weak", color: "#f43f5e" };
  if (score <= 2) return { score, label: "Fair", color: "#f59e0b" };
  if (score <= 3) return { score, label: "Good", color: "#06b6d4" };
  return { score, label: "Strong", color: "#10b981" };
}

const requirements = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "One number", test: (p: string) => /[0-9]/.test(p) },
  { label: "One special character", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const strength = useMemo(() => getPasswordStrength(password), [password]);
  const passwordsMatch = password && confirm && password === confirm;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed || !passwordsMatch) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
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
            <h1 className="text-2xl font-bold text-foreground mb-1.5">Create account</h1>
            <p className="text-sm text-foreground-2">Join thousands building financial clarity</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              placeholder="Alex Morgan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={<User size={14} />}
              required
            />
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={14} />}
              required
            />
            <div>
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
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

              {/* Password strength */}
              <AnimatePresence>
                {password && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 overflow-hidden"
                  >
                    <div className="flex gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <motion.div
                          key={i}
                          className="flex-1 h-1 rounded-full"
                          style={{
                            background: i <= strength.score ? strength.color : "#1e1e3a",
                          }}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ delay: i * 0.05 }}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs" style={{ color: strength.color }}>
                        {strength.label}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {requirements.map((req) => {
                        const met = req.test(password);
                        return (
                          <div key={req.label} className="flex items-center gap-1.5">
                            <div
                              className={cn(
                                "w-3.5 h-3.5 rounded-full flex items-center justify-center transition-colors",
                                met ? "bg-emerald" : "bg-surface-3"
                              )}
                            >
                              {met && <Check size={8} className="text-white" />}
                            </div>
                            <span className={cn("text-xs", met ? "text-foreground-2" : "text-muted")}>
                              {req.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div>
              <Input
                label="Confirm Password"
                type={showConfirm ? "text" : "password"}
                placeholder="Repeat your password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                icon={<Lock size={14} />}
                iconRight={
                  <motion.button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="text-muted hover:text-muted-2 transition-colors"
                    whileTap={{ scale: 0.9 }}
                  >
                    {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
                  </motion.button>
                }
                required
              />
              {confirm && !passwordsMatch && (
                <p className="text-xs text-rose mt-1.5">Passwords do not match</p>
              )}
              {confirm && passwordsMatch && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-emerald mt-1.5 flex items-center gap-1"
                >
                  <Check size={10} /> Passwords match
                </motion.p>
              )}
            </div>

            {/* Terms */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <motion.div
                onClick={() => setAgreed(!agreed)}
                className={cn(
                  "mt-0.5 w-4 h-4 rounded flex items-center justify-center border transition-colors flex-shrink-0",
                  agreed ? "bg-accent border-accent" : "border-border-2 bg-surface-3"
                )}
                whileTap={{ scale: 0.9 }}
              >
                {agreed && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <Check size={10} className="text-white" />
                  </motion.div>
                )}
              </motion.div>
              <span className="text-xs text-muted-2 leading-relaxed">
                I agree to the{" "}
                <Link href="#" className="text-accent-3 hover:text-accent">Terms of Service</Link>
                {" "}and{" "}
                <Link href="#" className="text-accent-3 hover:text-accent">Privacy Policy</Link>.
                Your data is encrypted and never sold.
              </span>
            </label>

            <Button
              type="submit"
              size="lg"
              className="w-full mt-2"
              loading={loading}
              disabled={!agreed || (!!confirm && !passwordsMatch)}
              iconRight={!loading ? <ArrowRight size={16} /> : undefined}
            >
              {loading ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          {/* Sign in link */}
          <p className="text-center text-sm text-muted-2 mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-accent-3 font-medium hover:text-accent transition-colors">
              Sign in →
            </Link>
          </p>
        </GlassCard>
      </motion.div>

      {/* Security note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 flex items-center gap-2 text-xs text-muted"
      >
        <Shield size={12} className="text-emerald" />
        <span>Bank-level 256-bit encryption · SOC 2 certified · GDPR compliant</span>
      </motion.div>
    </div>
  );
}
