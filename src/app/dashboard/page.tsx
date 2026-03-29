"use client";

import { AppShell } from "@/components/insure/AppShell";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Activity,
  Heart,
  Home,
  Car,
  Smartphone,
  AlertTriangle,
  CalendarClock,
  TrendingUp,
} from "lucide-react";

const policyTypes = [
  {
    key: "health",
    emoji: "🏥",
    title: "Health",
    summary: "Family floater — cashless at 8k+ hospitals.",
    benefits: "OPD rider, no-claim bonus stacking, pre-post 60 days.",
    icon: Activity,
    gradient: "from-emerald-500/30 to-teal-600/20",
  },
  {
    key: "life",
    emoji: "❤️",
    title: "Life (term)",
    summary: "₹1 cr cover — till age 60.",
    benefits: "Accidental death rider, monthly income option for family.",
    icon: Heart,
    gradient: "from-rose-500/30 to-violet-600/20",
  },
  {
    key: "motor",
    emoji: "🚗",
    title: "Motor",
    summary: "Comprehensive — IDV refreshed yearly.",
    benefits: "Zero-dep add-on, roadside assist, engine protect.",
    icon: Car,
    gradient: "from-amber-500/25 to-orange-600/20",
  },
  {
    key: "home",
    emoji: "🏠",
    title: "Home",
    summary: "Structure + contents — fire & burglary.",
    benefits: "Alternate rent, liability to third parties, locks re-keying.",
    icon: Home,
    gradient: "from-sky-500/25 to-blue-600/20",
  },
  {
    key: "gadgets",
    emoji: "📱",
    title: "Electronics",
    summary: "Laptop + phone — accidental + liquid.",
    benefits: "Doorstep repair, quick replacements, low excess on claims.",
    icon: Smartphone,
    gradient: "from-fuchsia-500/25 to-pink-600/20",
  },
];

const renewals = [
  { name: "Motor insurance", when: "Apr 12 · 14 days", urgent: true },
  { name: "Health floater", when: "Jun 03 · 66 days", urgent: false },
];

const riskAlerts = [
  {
    emoji: "⚠️",
    title: "Life cover vs income",
    detail: "Cover is ~4× annual income. Sweet spot is often 10–15×.",
    severity: "high" as const,
  },
  {
    emoji: "📄",
    title: "Missing doc: NCB letter",
    detail: "Upload last year’s policy for full no-claim discount.",
    severity: "med" as const,
  },
  {
    emoji: "🏥",
    title: "Waiting period",
    detail: "Specific illnesses: 24 months left on rider X — plan hospital spend.",
    severity: "low" as const,
  },
];

export default function DashboardPage() {
  const score = 72;

  return (
    <AppShell title="Home">
      <div className="grid gap-6 lg:grid-cols-3">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 rounded-3xl border border-slate-700/80 bg-slate-900/50 p-6 shadow-xl ring-1 ring-white/5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-400">
                Coverage score
              </p>
              <p className="mt-1 text-4xl font-bold tabular-nums text-white">
                {score}
                <span className="text-lg font-semibold text-slate-500">
                  /100
                </span>
              </p>
              <p className="mt-2 max-w-md text-sm text-slate-400">
                You’re doing better than average on breadth — tighten life
                cover &amp; docs to climb higher. Not a grade on you — just a
                nudge. 📈
              </p>
            </div>
            <motion.div
              className="relative h-28 w-28 shrink-0 rounded-full p-1"
              style={{
                background: `conic-gradient(from -90deg, #22d3ee 0deg, #a78bfa ${score * 3.6}deg, rgba(51,65,85,0.75) ${score * 3.6}deg)`,
              }}
              initial={{ opacity: 0.5, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950/95">
                <TrendingUp className="h-8 w-8 text-cyan-300/90" />
              </div>
            </motion.div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {renewals.map((r) => (
              <div
                key={r.name}
                className={`flex items-center gap-3 rounded-2xl border p-4 ${
                  r.urgent
                    ? "border-amber-500/40 bg-amber-500/10"
                    : "border-slate-700 bg-slate-800/40"
                }`}
              >
                <CalendarClock
                  className={`h-8 w-8 shrink-0 ${r.urgent ? "text-amber-300" : "text-slate-400"}`}
                />
                <div>
                  <p className="font-medium text-white">{r.name}</p>
                  <p className="text-sm text-slate-400">{r.when}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl border border-slate-700/80 bg-gradient-to-b from-slate-900/80 to-slate-950/90 p-6 shadow-xl"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-rose-300">
            <AlertTriangle className="h-5 w-5" />
            Risk alerts
          </div>
          <ul className="mt-4 space-y-3">
            {riskAlerts.map((a, idx) => (
              <motion.li
                key={a.title}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + idx * 0.08 }}
                className={`rounded-2xl border p-3 text-sm ${
                  a.severity === "high"
                    ? "border-rose-500/35 bg-rose-500/10"
                    : a.severity === "med"
                      ? "border-amber-500/30 bg-amber-500/5"
                      : "border-slate-600 bg-slate-800/50"
                }`}
              >
                <p className="font-medium text-white">
                  {a.emoji} {a.title}
                </p>
                <p className="mt-1 text-slate-400">{a.detail}</p>
              </motion.li>
            ))}
          </ul>
        </motion.section>
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-white">
          Your policies — tap to learn in 30 seconds ⚡
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          We’ll keep the tea hot and the jargon ice-cold.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {policyTypes.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.li
                key={p.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <div
                  className={`flex h-full flex-col rounded-2xl border border-slate-700/80 bg-slate-900/50 p-5 shadow-lg transition hover:border-cyan-500/35 hover:shadow-cyan-500/10 bg-gradient-to-br ${p.gradient}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{p.emoji}</span>
                    <Icon className="h-6 w-6 text-cyan-200/90" />
                    <span className="font-semibold text-white">{p.title}</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-200">{p.summary}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    <span className="font-medium text-slate-300">
                      Key perks:
                    </span>{" "}
                    {p.benefits}
                  </p>
                  <Link
                    href={
                      p.key === "health"
                        ? "/learn/health"
                        : p.key === "gadgets"
                          ? "/policy/sixty"
                          : "/policy/sixty"
                    }
                    className="mt-4 inline-flex items-center justify-center rounded-full bg-white/10 px-4 py-2.5 text-sm font-semibold text-cyan-100 ring-1 ring-white/15 transition hover:bg-white/15"
                  >
                    Tap to learn in 30 seconds — yes, actually ⏱️
                  </Link>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </section>
    </AppShell>
  );
}
