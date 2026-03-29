"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/insure/AppShell";
import { ProgressDots } from "@/components/insure/ProgressDots";
import { ArrowRight, PartyPopper } from "lucide-react";

type Stage =
  | "student"
  | "young_professional"
  | "married"
  | "parent"
  | "retired";

const stages: {
  id: Stage;
  emoji: string;
  label: string;
  blurb: string;
}[] = [
  {
    id: "student",
    emoji: "🎓",
    label: "Student",
    blurb: "Lean coverage, big peace of mind — accident & basics first.",
  },
  {
    id: "young_professional",
    emoji: "💼",
    label: "Young professional",
    blurb: "Build health + term life early — premiums love youth.",
  },
  {
    id: "married",
    emoji: "💍",
    label: "Married / partnered",
    blurb: "Align health, life & home — one shared money picture.",
  },
  {
    id: "parent",
    emoji: "👨‍👩‍👧",
    label: "Parent",
    blurb: "Family floater health, higher life cover, safe rides & roof.",
  },
  {
    id: "retired",
    emoji: "🌴",
    label: "Retired",
    blurb: "Health is king — review life cover & simplify motor/home.",
  },
];

const suggestions: Record<
  Stage,
  { emoji: string; title: string; why: string }[]
> = {
  student: [
    { emoji: "🏥", title: "Health (individual)", why: "Cashless + OPD if you can swing it." },
    { emoji: "🏍️", title: "Motor (if you ride/drive)", why: "Mandatory + protects your wallet." },
    { emoji: "📱", title: "Gadget insurance", why: "Laptop/phone = assignments & side hustles." },
  ],
  young_professional: [
    { emoji: "🏥", title: "Health (higher sum insured)", why: "Lifestyle creep meets medical inflation." },
    { emoji: "❤️", title: "Term life", why: "Lock rates while you’re healthy." },
    { emoji: "🏠", title: "Renters / home contents", why: "Your stuff matters even if you don’t own the walls." },
  ],
  married: [
    { emoji: "🏥", title: "Family floater health", why: "One policy, whole household." },
    { emoji: "❤️", title: "Term life (both)", why: "Replace income if life does the unexpected." },
    { emoji: "🏠", title: "Home / fire", why: "Joint goals → joint protection." },
  ],
  parent: [
    { emoji: "🏥", title: "Family floater + top-up", why: "Kids + parents in one view — avoid gaps." },
    { emoji: "❤️", title: "Life cover bump", why: "School fees don’t pause for anyone." },
    { emoji: "🚗", title: "Motor comprehensive", why: "School runs & road chaos — be covered." },
  ],
  retired: [
    { emoji: "🏥", title: "Senior health / super top-up", why: "Hospital bills don’t retire." },
    { emoji: "🏠", title: "Home", why: "Protect the nest you finally enjoy." },
    { emoji: "📱", title: "Gadget (optional)", why: "Tele-health & family video — stay connected." },
  ],
};

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [stage, setStage] = useState<Stage | null>(null);

  return (
    <AppShell>
      <div className="mx-auto max-w-lg">
        <ProgressDots total={2} current={step} />
        {step === 0 && (
          <div className="mt-8">
            <p className="text-center text-sm font-medium uppercase tracking-wider text-cyan-400/90">
              Step 1 of 2
            </p>
            <h2 className="mt-2 text-center text-2xl font-bold text-white">
              Where are you in life right now?{" "}
              <span className="inline-block animate-bounce">✨</span>
            </h2>
            <p className="mt-2 text-center text-slate-400">
              No wrong answers — we’ll tune suggestions to feel relevant, not
              robotic.
            </p>
            <ul className="mt-8 space-y-3">
              {stages.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setStage(s.id);
                      setStep(1);
                    }}
                    className="flex w-full items-center gap-4 rounded-2xl border border-slate-700/80 bg-slate-900/60 p-4 text-left transition hover:border-cyan-500/50 hover:bg-slate-800/80"
                  >
                    <span className="text-3xl">{s.emoji}</span>
                    <div>
                      <p className="font-semibold text-white">{s.label}</p>
                      <p className="text-sm text-slate-400">{s.blurb}</p>
                    </div>
                    <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-slate-500" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {step === 1 && stage && (
          <div className="mt-8">
            <p className="text-center text-sm font-medium uppercase tracking-wider text-cyan-400/90">
              Ta-da — your starter pack
            </p>
            <h2 className="mt-2 text-center text-2xl font-bold text-white">
              Here’s what we’d nudge you toward{" "}
              <PartyPopper className="inline h-7 w-7 text-amber-400" />
            </h2>
            <p className="mt-2 text-center text-slate-400">
              Friendly hints, not a lecture. Add what fits; skip what doesn’t.
            </p>
            <ul className="mt-8 space-y-3">
              {suggestions[stage].map((item) => (
                <li
                  key={item.title}
                  className="flex gap-3 rounded-2xl border border-slate-700/80 bg-slate-900/50 p-4"
                >
                  <span className="text-2xl">{item.emoji}</span>
                  <div>
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="text-sm text-slate-400">{item.why}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => {
                  setStep(0);
                  setStage(null);
                }}
                className="rounded-full border border-slate-600 px-6 py-3 text-sm font-medium text-slate-300 hover:bg-slate-800"
              >
                ← Pick another life stage
              </button>
              <Link
                href="/welcome"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25"
              >
                Continue to welcome tour
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
