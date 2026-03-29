"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/insure/AppShell";
import { ProgressDots } from "@/components/insure/ProgressDots";
import { ClipboardList, LineChart, Lightbulb, Sparkles } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    emoji: "📥",
    title: "Add your policies",
    body: "Toss in health, life, motor, home, gadgets — we’ll organize renewal dates & key numbers so nothing sneaks up on you.",
  },
  {
    icon: LineChart,
    emoji: "🧠",
    title: "Understand your coverage",
    body: "We translate policy-speak into human: what’s covered, what’s fuzzy, and where you might be under (or over) insured.",
  },
  {
    icon: Lightbulb,
    emoji: "⚡",
    title: "Get smart claim tips",
    body: "Before you file, get a friendly checklist: docs to keep handy, common gotchas, and how to avoid a sad rejected claim.",
  },
];

export default function WelcomeTourPage() {
  const [i, setI] = useState(0);
  const step = steps[i];
  const Icon = step.icon;

  return (
    <AppShell>
      <div className="mx-auto max-w-md text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-200 ring-1 ring-violet-500/30">
          <Sparkles className="h-3.5 w-3.5" />
          Welcome tour · 3 quick beats
        </div>
        <ProgressDots total={steps.length} current={i} />
        <div
          key={i}
          className="mt-8 rounded-3xl border border-slate-700/80 bg-slate-900/60 p-8 shadow-2xl"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/30 to-violet-600/40 text-3xl ring-1 ring-white/10">
            <span className="mr-1">{step.emoji}</span>
            <Icon className="h-8 w-8 text-cyan-300" aria-hidden />
          </div>
          <h2 className="mt-6 text-xl font-bold text-white md:text-2xl">
            {step.title}
          </h2>
          <p className="mt-3 text-left text-sm leading-relaxed text-slate-300">
            {step.body}
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {i > 0 && (
            <button
              type="button"
              onClick={() => setI((x) => x - 1)}
              className="rounded-full border border-slate-600 px-6 py-2.5 text-sm text-slate-300 hover:bg-slate-800"
            >
              Back
            </button>
          )}
          {i < steps.length - 1 ? (
            <button
              type="button"
              onClick={() => setI((x) => x + 1)}
              className="rounded-full bg-cyan-500 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Next — let’s gooo 🚀
            </button>
          ) : (
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg"
            >
              Jump to my dashboard 🎉
            </Link>
          )}
        </div>
        <p className="mt-6 text-xs text-slate-500">
          Psst — you can replay this anytime from Help (coming soon).
        </p>
      </div>
    </AppShell>
  );
}
