"use client";

import { AppShell } from "@/components/insure/AppShell";
import { useState } from "react";

type Turn = {
  role: "intel" | "you";
  text: string;
};

const chat: Turn[] = [
  {
    role: "intel",
    text: "Let’s walk a bike accident scenario — calm voice, clear moves. You scraped a car at a signal. No one badly hurt. What do you do first? 🏍️",
  },
  {
    role: "you",
    text: "I apologized and wanted to settle cash…",
  },
  {
    role: "intel",
    text: "Do: exchange numbers, take photos, note time/place. Don’t: admit fault in writing to random strangers — say you’ll follow insurer process. Neutral tone wins. 📸",
  },
  {
    role: "you",
    text: "Should I move my bike?",
  },
  {
    role: "intel",
    text: "If safe, yes — avoid blocking traffic & secondary crashes. Snap damage first if you can. Do: call insurer helpline within 24–48h (check your policy). Don’t flee — hit-and-run is a different movie. 🎬❌",
  },
  {
    role: "you",
    text: "Third party says they’ll file FIR.",
  },
  {
    role: "intel",
    text: "Do: cooperate, get copy of FIR, inform insurer. Don’t argue on the road — de-escalate. Your comprehensive may cover own damage; third-party liability handles injury/property to others per limits. 🧾",
  },
  {
    role: "intel",
    text: "Checklist: photos ✓, insurer intimation ✓, FIR if filed ✓, repair only after survey if required ✓. You handled a scary moment like a pro. 💪",
  },
];

export default function ClaimScenarioPage() {
  const [shown, setShown] = useState(2);

  return (
    <AppShell title="Scenario: bike accident">
      <div className="mx-auto max-w-xl">
        <p className="text-sm text-slate-400">
          Conversational Q&amp;A — do’s &amp; don’ts for a common road bump.
        </p>
        <div className="mt-6 space-y-4">
          {chat.slice(0, shown).map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "you" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === "you"
                    ? "bg-violet-600/25 text-slate-100 ring-1 ring-violet-500/40"
                    : "bg-slate-800/90 text-slate-200 ring-1 ring-slate-700"
                }`}
              >
                {m.role === "intel" && (
                  <span className="mb-1 block text-xs font-semibold text-cyan-400">
                    Insure Intel
                  </span>
                )}
                {m.text}
              </div>
            </div>
          ))}
        </div>
        {shown < chat.length && (
          <button
            type="button"
            onClick={() => setShown((s) => Math.min(s + 2, chat.length))}
            className="mt-6 w-full rounded-2xl bg-slate-800 py-3 text-sm font-medium text-cyan-200 ring-1 ring-slate-600 hover:bg-slate-700"
          >
            Show next beats ↓
          </button>
        )}
      </div>
    </AppShell>
  );
}
