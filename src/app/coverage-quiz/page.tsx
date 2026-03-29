"use client";

import { AppShell } from "@/components/insure/AppShell";
import { useState } from "react";
import { ProgressDots } from "@/components/insure/ProgressDots";

const qs = [
  {
    q: "Is your health sum insured at least roughly one major surgery + ICU stay in your city?",
    weight: 20,
    yesScore: 20,
  },
  {
    q: "Is term life cover roughly 10× your annual income (or shared fairly between partners)?",
    weight: 25,
    yesScore: 25,
  },
  {
    q: "Do you avoid duplicate overlapping covers (e.g., two full indemnity health policies with tiny differences)?",
    weight: 15,
    yesScore: 15,
  },
  {
    q: "Have you added critical riders you actually need (accident / disability) vs random bells?",
    weight: 15,
    yesScore: 15,
  },
  {
    q: "Are renewal dates & nominee details up to date across policies?",
    weight: 25,
    yesScore: 25,
  },
];

export default function CoverageQuizPage() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  function answer(yes: boolean) {
    const item = qs[i];
    if (yes) setScore((s) => s + item.yesScore);
    if (i < qs.length - 1) setI((x) => x + 1);
    else setDone(true);
  }

  const suggestions =
    score >= 80
      ? [
          "You’re in great shape — schedule an annual skim for new riders only.",
        ]
      : score >= 55
        ? [
            "Bump term life toward 10–15× income if dependents rely on you.",
            "Add a super top-up health plan instead of duplicating base cover.",
          ]
        : [
            "Increase health sum insured or add top-up — inflation is not polite.",
            "Raise life cover first; it’s cheaper when you’re younger & healthier.",
            "Merge duplicate policies after porting comparison — fewer renewal headaches.",
          ];

  return (
    <AppShell title="Coverage Health Check">
      <div className="mx-auto max-w-lg">
        {!done ? (
          <>
            <ProgressDots total={qs.length} current={i} />
            <p className="mt-6 text-xs font-medium uppercase text-cyan-400">
              Question {i + 1} / {qs.length}
            </p>
            <h2 className="mt-2 text-lg font-semibold text-white">
              {qs[i].q}
            </h2>
            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={() => answer(true)}
                className="flex-1 rounded-2xl bg-emerald-600/80 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
              >
                Yes / mostly ✅
              </button>
              <button
                type="button"
                onClick={() => answer(false)}
                className="flex-1 rounded-2xl border border-slate-600 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800"
              >
                Not yet 🤔
              </button>
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-slate-700 bg-slate-900/70 p-8 text-center shadow-2xl">
            <p className="text-sm text-slate-400">Your coverage health score</p>
            <p className="mt-2 text-5xl font-bold tabular-nums text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
              {score}
            </p>
            <p className="mt-4 text-left text-sm text-slate-300">
              <span className="font-semibold text-white">Suggestions:</span>
            </p>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-left text-sm text-slate-400">
              {suggestions.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setI(0);
                setScore(0);
                setDone(false);
              }}
              className="mt-8 w-full rounded-full border border-slate-600 py-3 text-sm text-slate-300 hover:bg-slate-800"
            >
              Retake quiz
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
