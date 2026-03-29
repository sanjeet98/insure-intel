"use client";

import { AppShell } from "@/components/insure/AppShell";
import { useState } from "react";
import { Loader2, ClipboardCheck } from "lucide-react";

const questions = [
  {
    id: "incident",
    label: "What happened?",
    options: [
      { value: "accident", label: "Road accident (vehicle damage)" },
      { value: "health", label: "Hospital admission / surgery" },
      { value: "theft", label: "Theft / burglary" },
      { value: "dui", label: "Incident involving DUI (be honest)" },
    ],
  },
  {
    id: "policyType",
    label: "Which policy are we leaning on?",
    options: [
      { value: "motor", label: "Motor comprehensive" },
      { value: "health", label: "Health insurance" },
      { value: "home", label: "Home / contents" },
      { value: "none", label: "Not sure / not added yet" },
    ],
  },
  {
    id: "hospitalized",
    label: "Was there hospitalization overnight?",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No / only OPD" },
      { value: "na", label: "N/A (not a health claim)" },
    ],
  },
  {
    id: "reportedOnTime",
    label: "Did you inform the insurer within their usual window?",
    options: [
      { value: "yes", label: "Yes, on time" },
      { value: "no", label: "Late / not yet" },
    ],
  },
];

type Answers = Record<string, string>;

export default function ClaimHelperPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    canYouClaim: string;
    approxHowMuch: string;
    stepsToFile: string[];
    friendlyNote: string;
  } | null>(null);

  async function submitWith(next: Answers) {
    setLoading(true);
    try {
      const res = await fetch("/api/claim-helper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          incident: next.incident,
          policyType: next.policyType,
          hospitalized: next.hospitalized,
          reportedOnTime: next.reportedOnTime,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setResult(data);
    } catch {
      setResult({
        canYouClaim: "Something glitched — try again in a sec.",
        approxHowMuch: "—",
        stepsToFile: ["Retry the helper", "Or head to insurer helpline"],
        friendlyNote: "Tech happens. You’ve got this. 🍀",
      });
    } finally {
      setLoading(false);
    }
  }

  const q = questions[step];
  const progress = ((step + 1) / questions.length) * 100;

  return (
    <AppShell title="Claim helper">
      <div className="mx-auto max-w-lg">
        <p className="text-sm text-slate-400">
          3–4 quick taps — we’ll reply with plain-language next steps. No
          robospeak. 🤖➡️🧠
        </p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {!result && q && (
          <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/60 p-6">
            <p className="text-xs font-medium uppercase tracking-wide text-cyan-400">
              Question {step + 1} / {questions.length}
            </p>
            <h2 className="mt-2 text-lg font-semibold text-white">{q.label}</h2>
            <ul className="mt-4 space-y-2">
              {q.options.map((o) => (
                <li key={o.value}>
                  <button
                    type="button"
                    onClick={() => {
                      const next = { ...answers, [q.id]: o.value };
                      setAnswers(next);
                      if (step < questions.length - 1) setStep((s) => s + 1);
                      else void submitWith(next);
                    }}
                    className="w-full rounded-xl border border-slate-600 bg-slate-800/50 px-4 py-3 text-left text-sm text-slate-200 transition hover:border-cyan-500/50 hover:bg-slate-800"
                  >
                    {o.label}
                  </button>
                </li>
              ))}
            </ul>
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="mt-4 text-sm text-slate-500 hover:text-slate-300"
              >
                ← Back
              </button>
            )}
          </div>
        )}

        {loading && (
          <div className="mt-10 flex flex-col items-center gap-2 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
            Crunching your answers…
          </div>
        )}

        {result && !loading && (
          <div className="mt-8 space-y-6">
            <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-5">
              <p className="text-xs font-semibold uppercase text-cyan-300">
                Can you claim?
              </p>
              <p className="mt-2 text-white">{result.canYouClaim}</p>
            </div>
            <div className="rounded-2xl border border-violet-500/30 bg-violet-500/10 p-5">
              <p className="text-xs font-semibold uppercase text-violet-300">
                Approx how much?
              </p>
              <p className="mt-2 text-slate-200">{result.approxHowMuch}</p>
            </div>
            <div className="rounded-2xl border border-slate-600 bg-slate-900/70 p-5">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-400">
                <ClipboardCheck className="h-4 w-4" />
                Steps to file
              </p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-200">
                {result.stepsToFile.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>
            <p className="text-center text-sm text-slate-400">
              {result.friendlyNote}
            </p>
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setStep(0);
                setAnswers({});
              }}
              className="w-full rounded-full border border-slate-600 py-3 text-sm font-medium text-slate-300 hover:bg-slate-800"
            >
              Start over
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
