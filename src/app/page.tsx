"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  Zap,
  TrendingUp,
  Shield,
  Sparkles,
  BarChart3,
  Target,
  PieChart,
  CreditCard,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { GlassCard } from "@/components/ui/GlassCard";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false, loading: () => <div className="w-full h-full" /> }
);

const features = [
  {
    icon: BarChart3,
    color: "#6366f1",
    title: "Real-Time Analytics",
    description: "Beautiful charts and graphs that update live, giving you instant clarity on your financial health.",
  },
  {
    icon: Target,
    color: "#10b981",
    title: "Smart Budget Goals",
    description: "Set intelligent budgets with AI-powered warnings and predictive spending insights.",
  },
  {
    icon: PieChart,
    color: "#06b6d4",
    title: "Category Insights",
    description: "Automatically categorize transactions and visualize where your money actually goes.",
  },
  {
    icon: Shield,
    color: "#f59e0b",
    title: "Savings Planner",
    description: "Track savings goals with animated progress indicators and projected achievement dates.",
  },
  {
    icon: CreditCard,
    color: "#8b5cf6",
    title: "Transaction Tracking",
    description: "Log every transaction with smart filtering, search, and beautiful list animations.",
  },
  {
    icon: TrendingUp,
    color: "#f43f5e",
    title: "Wealth Growth",
    description: "Monitor your net worth trajectory with cinematic animated trend charts.",
  },
];

const stats = [
  { label: "Active Users", value: 50000, suffix: "+" },
  { label: "Transactions Logged", value: 2400000, suffix: "+" },
  { label: "Avg Monthly Savings", value: 3800, prefix: "$" },
  { label: "Budget Goals Met", value: 94, suffix: "%" },
];

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center">
        {/* Background layers */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[130px] animate-pulse-slow" />
          <div
            className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] rounded-full bg-cyan/8 blur-[110px] animate-pulse-slow"
            style={{ animationDelay: "2.5s" }}
          />
          <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] rounded-full bg-accent-2/8 blur-[100px] animate-float" />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          {/* Radial gradient fade at edges */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(99,102,241,0.08),transparent)]" />
        </div>

        {/* 3D hero scene (desktop right side) */}
        <motion.div
          className="absolute right-0 top-0 w-full lg:w-1/2 h-full hidden lg:block"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <HeroScene />
        </motion.div>

        {/* Hero content */}
        <div className="relative z-10 container mx-auto px-6 pt-20 pb-10 lg:max-w-none lg:pl-20 lg:pr-0 lg:w-1/2">
          {/* Badge pill */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/30 bg-accent/10 mb-7 backdrop-blur-sm"
          >
            <Sparkles size={12} className="text-accent-3" />
            <span className="text-xs font-semibold text-accent-3 tracking-wide">
              Premium Finance Intelligence
            </span>
            <span className="w-1 h-1 rounded-full bg-accent-3 opacity-60" />
            <span className="text-xs text-muted-2">v2.0</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-5xl sm:text-6xl xl:text-7xl font-bold text-foreground mb-5 leading-[1.04] tracking-tight"
          >
            Your money,
            <br />
            <span className="bg-gradient-to-r from-accent via-accent-2 to-cyan bg-clip-text text-transparent">
              finally clear
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="text-lg text-foreground-2 mb-9 max-w-md leading-relaxed"
          >
            Track spending, visualize wealth, and reach your goals with the most
            beautiful financial tracker ever built. Powered by cinematic animations
            and AI insights.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="flex items-center gap-4 flex-wrap"
          >
            <Link href="/dashboard">
              <Button size="lg" iconRight={<ArrowRight size={18} />} className="shadow-accent-lg">
                Open Dashboard
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="glass">
                Sign In
              </Button>
            </Link>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex items-center gap-3 mt-7 text-xs text-muted-2"
          >
            <Shield size={13} className="text-emerald" />
            <span>Bank-level security</span>
            <span className="w-1 h-1 rounded-full bg-border-2" />
            <Zap size={13} className="text-accent-3" />
            <span>60fps animations</span>
            <span className="w-1 h-1 rounded-full bg-border-2" />
            <span>Free to use</span>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-border-2 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-accent-3 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-t border-border relative">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-foreground mb-1.5">
                  <CountUp
                    end={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    duration={2}
                    decimals={0}
                  />
                </div>
                <p className="text-sm text-muted-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="text-xs font-semibold text-accent-3 tracking-widest uppercase mb-4 block">
              Everything you need
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-5 tracking-tight">
              Premium financial tools,{" "}
              <span className="text-gradient">beautifully crafted</span>
            </h2>
            <p className="text-foreground-2 max-w-xl mx-auto leading-relaxed">
              Every feature is designed with cinematic motion and precision. Because your
              finances deserve more than boring spreadsheets.
            </p>
          </motion.div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <GlassCard
                    className="p-6 h-full group"
                    hover
                    glow
                    glowColor={`${feature.color}20`}
                  >
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: `radial-gradient(circle at 50% 0%, ${feature.color}08, transparent 60%)` }}
                    />
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 relative"
                      style={{ background: `${feature.color}18` }}
                    >
                      <Icon size={20} style={{ color: feature.color }} />
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-foreground-2 leading-relaxed">
                      {feature.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-2 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border-2 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-accent/[0.04] blur-[150px]" />
        </div>

        <div className="container mx-auto px-6 max-w-3xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center mx-auto mb-7 shadow-accent-lg">
              <Zap size={24} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-5 tracking-tight">
              Ready to take control?
            </h2>
            <p className="text-foreground-2 mb-9 text-lg leading-relaxed">
              Join thousands of people who use FinTrack to build wealth, cut
              waste, and finally understand their money.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link href="/dashboard">
                <Button size="lg" iconRight={<ChevronRight size={18} />} className="shadow-accent-lg">
                  Start for Free
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="lg" variant="secondary">
                  Create Account
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-6 max-w-6xl flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center">
              <Zap size={14} className="text-white" />
            </div>
            <span className="font-bold text-foreground text-sm">FinTrack</span>
            <span className="text-xs text-muted-2 ml-1">Premium</span>
          </div>
          <p className="text-xs text-muted-2">
            © 2024 FinTrack. Premium financial intelligence.
          </p>
        </div>
      </footer>
    </div>
  );
}
