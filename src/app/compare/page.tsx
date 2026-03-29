import { AppShell } from "@/components/insure/AppShell";
import { ThumbsUp, ThumbsDown, Scale } from "lucide-react";

export default function ComparePage() {
  return (
    <AppShell title="Keep current vs switch">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm text-slate-400">
          Neutral advisory tone — we don’t pick winners; we surface trade-offs
          so you decide with confidence. ⚖️
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6">
            <div className="flex items-center gap-2 text-emerald-300">
              <ThumbsUp className="h-5 w-5" />
              <h2 className="font-semibold">Keep current policy</h2>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex gap-2">
                <span className="text-emerald-400">+</span>
                Waiting periods already served — especially valuable for health.
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-400">+</span>
                No fresh medical underwriting if nothing major changed.
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-400">+</span>
                Less paperwork short-term; continuity of no-claim benefits where
                applicable.
              </li>
              <li className="flex gap-2">
                <span className="text-amber-400">~</span>
                Premium may creep — compare inflation vs benefits yearly.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-violet-500/30 bg-violet-500/5 p-6">
            <div className="flex items-center gap-2 text-violet-300">
              <ThumbsDown className="h-5 w-5" />
              <h2 className="font-semibold">Switch to new one</h2>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex gap-2">
                <span className="text-violet-400">+</span>
                Might get wider network, better riders, or higher sum insured.
              </li>
              <li className="flex gap-2">
                <span className="text-violet-400">+</span>
                Porting rules let you carry some continuity — verify with both
                insurers.
              </li>
              <li className="flex gap-2">
                <span className="text-rose-400">−</span>
                Fresh waiting periods may apply to specific benefits — read
                offer carefully.
              </li>
              <li className="flex gap-2">
                <span className="text-rose-400">−</span>
                Switch friction: documentation, medical tests, timing with
                renewal.
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-8 flex gap-3 rounded-2xl border border-slate-600 bg-slate-900/60 p-5 text-sm text-slate-300">
          <Scale className="h-6 w-6 shrink-0 text-cyan-400" />
          <p>
            Insure Intel can line up both columns side-by-side with your actual
            numbers — premiums, co-pay, room rent caps, and claim CSAT signals —
            so the decision feels boring-in-a-good-way, not scary.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
