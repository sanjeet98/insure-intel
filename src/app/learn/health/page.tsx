"use client";

import { AppShell } from "@/components/insure/AppShell";
import { useState } from "react";

const script: { from: "app" | "you"; text: string }[] = [
  {
    from: "app",
    text: "Hey — I’m your tiny health-policy guide. No fine-print fog. Ask me anything, or tap a term below. 👋",
  },
  {
    from: "app",
    text: "Let’s decode three biggies: **deductible**, **co-pay**, and **waiting period**. I’ll use real-life vibes, not lawyer Latin.",
  },
  {
    from: "app",
    text: "**Deductible** = the bill slice you clear before insurance kicks in. Example: ₹10k deductible on a ₹80k surgery → you pay first ₹10k, insurer looks at the ₹70k (subject to policy limits). Think of it as your “entry ticket.” 🎟️",
  },
  {
    from: "you",
    text: "So… higher deductible = cheaper premium?",
  },
  {
    from: "app",
    text: "Usually yes — you’re taking more upfront risk, so the insurer charges less yearly. Great if you have an emergency fund; less great if cashflow is tight month-to-month. ⚖️",
  },
  {
    from: "app",
    text: "**Co-pay** = you still pay a % *even after* deductible. Example: 20% co-pay on an approved ₹50k claim → you pay ₹10k, insurer ₹40k. It’s a “we’re in this together” split — but read the % carefully. 🤝",
  },
  {
    from: "app",
    text: "**Waiting period** = chill time before certain covers activate. Common cold might be day 1; maternity or specific illnesses might be 2–4 years. Real-life: don’t plan a knee surgery in month 2 if your policy says 24 months for that condition. ⏳",
  },
  {
    from: "you",
    text: "Yikes — how do I not get surprised?",
  },
  {
    from: "app",
    text: "Save discharge summaries, bills, and insurer emails. Before a big procedure, send a **pre-auth** request — you’ll learn what’s covered *before* the bill hits. That’s adulting, but make it easy. ✅",
  },
];

const chips = ["Deductible", "Co-pay", "Waiting period", "Cashless"];

export default function HealthLearnPage() {
  const [revealed, setRevealed] = useState(3);

  return (
    <AppShell title="Health policy — chat explainer">
      <div className="mx-auto max-w-xl">
        <p className="text-sm text-slate-400">
          Scroll to read like a chat — friendly guide mode on. 💬
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map((c) => (
            <span
              key={c}
              className="rounded-full bg-slate-800 px-3 py-1 text-xs text-cyan-200 ring-1 ring-slate-600"
            >
              {c}
            </span>
          ))}
        </div>
        <div className="mt-6 space-y-4">
          {script.slice(0, revealed).map((m, i) => (
            <div
              key={i}
              className={`flex ${m.from === "you" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.from === "you"
                    ? "bg-cyan-600/30 text-slate-100 ring-1 ring-cyan-500/40"
                    : "bg-slate-800/90 text-slate-200 ring-1 ring-slate-700"
                }`}
              >
                {m.text.split("**").map((part, j) =>
                  j % 2 === 1 ? (
                    <strong key={j} className="text-white">
                      {part}
                    </strong>
                  ) : (
                    <span key={j}>{part}</span>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
        {revealed < script.length && (
          <button
            type="button"
            onClick={() => setRevealed((r) => Math.min(r + 2, script.length))}
            className="mt-6 w-full rounded-2xl border border-dashed border-slate-600 py-3 text-sm font-medium text-cyan-300 hover:bg-slate-800/80"
          >
            Keep the conversation going ↓
          </button>
        )}
        {revealed >= script.length && (
          <p className="mt-6 text-center text-sm text-emerald-400/90">
            You’ve got the basics. Next: add your real policy numbers in the
            app so we can personalize this. 🎯
          </p>
        )}
      </div>
    </AppShell>
  );
}
