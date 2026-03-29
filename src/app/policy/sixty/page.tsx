import { AppShell } from "@/components/insure/AppShell";
import { CheckCircle2, XCircle, Clock, Shield } from "lucide-react";

const covered = [
  "In-patient hospitalization (room, ICU, surgery)",
  "Day-care procedures listed in the policy",
  "Pre & post hospitalization within limits",
];

const notCovered = [
  "Cosmetic treatment (unless accident reconstructive)",
  "Self-inflicted injury or substance abuse",
  "Experimental treatments not approved by insurer",
];

const claimWhen = [
  "Emergency: inform within 24–48h (check your card)",
  "Planned: pre-authorization before admission",
  "Within claim filing window from discharge (often 15–45 days)",
];

export default function PolicySixtyPage() {
  return (
    <AppShell title="Policy in 60 seconds">
      <div className="mx-auto max-w-2xl">
        <p className="text-sm text-slate-400">
          We swallowed the PDF so you don’t have to. Here’s the human version.
          ⏱️
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <section className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-5">
            <div className="flex items-center gap-2 text-emerald-300">
              <CheckCircle2 className="h-6 w-6" />
              <h2 className="font-semibold">What’s covered</h2>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {covered.map((x) => (
                <li
                  key={x}
                  className="flex gap-2 rounded-lg bg-emerald-500/10 px-2 py-1.5"
                >
                  <span className="text-emerald-400">✓</span>
                  {x}
                </li>
              ))}
            </ul>
            <span className="mt-3 inline-block rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-200">
              tag: core cover
            </span>
          </section>

          <section className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-5">
            <div className="flex items-center gap-2 text-rose-300">
              <XCircle className="h-6 w-6" />
              <h2 className="font-semibold">What’s not</h2>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {notCovered.map((x) => (
                <li
                  key={x}
                  className="flex gap-2 rounded-lg bg-rose-500/10 px-2 py-1.5"
                >
                  <span className="text-rose-400">✕</span>
                  {x}
                </li>
              ))}
            </ul>
            <span className="mt-3 inline-block rounded-full bg-rose-500/20 px-2 py-0.5 text-xs font-medium text-rose-200">
              tag: exclusions
            </span>
          </section>

          <section className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-5">
            <div className="flex items-center gap-2 text-amber-300">
              <Clock className="h-6 w-6" />
              <h2 className="font-semibold">When you can claim</h2>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {claimWhen.map((x) => (
                <li
                  key={x}
                  className="flex gap-2 rounded-lg bg-amber-500/10 px-2 py-1.5"
                >
                  <span className="text-amber-400">⏰</span>
                  {x}
                </li>
              ))}
            </ul>
            <span className="mt-3 inline-block rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-medium text-amber-200">
              tag: timelines
            </span>
          </section>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-slate-700 bg-slate-900/60 p-4 text-sm text-slate-300">
          <Shield className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
          <p>
            This sample is illustrative. Your actual policy wording wins — we
            help you find and read the right clauses without the headache.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
