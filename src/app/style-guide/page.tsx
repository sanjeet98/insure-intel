import { AppShell } from "@/components/insure/AppShell";

export default function StyleGuidePage() {
  return (
    <AppShell title="Microcopy style guide">
      <div className="prose prose-invert prose-sm max-w-none">
        <section className="rounded-2xl border border-slate-700 bg-slate-900/50 p-6">
          <h2 className="mt-0 text-lg font-bold text-white">Tone</h2>
          <ul className="text-slate-300">
            <li>
              <strong className="text-cyan-300">Friendly</strong> — like a smart
              friend who reads contracts so you don’t have to.
            </li>
            <li>
              <strong className="text-cyan-300">Clear</strong> — short
              sentences, active voice, one idea per line.
            </li>
            <li>
              <strong className="text-cyan-300">Non-salesy</strong> — we explain
              trade-offs; we don’t fake urgency or shame.
            </li>
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-700 bg-slate-900/50 p-6">
          <h2 className="mt-0 text-lg font-bold text-white">Emoji rules</h2>
          <ul className="text-slate-300">
            <li>Use 0–2 per message in product UI; never replace facts with emoji.</li>
            <li>
              Prefer supportive emojis (✅ 🤝 📎) over alarming ones unless it’s
              truly urgent.
            </li>
            <li>
              Don’t stack emoji like punctuation — one tasteful burst is enough.
            </li>
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-700 bg-slate-900/50 p-6">
          <h2 className="mt-0 text-lg font-bold text-white">
            Financial &amp; legal terms
          </h2>
          <div className="overflow-hidden rounded-xl border border-slate-600">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800/80 text-slate-400">
                <tr>
                  <th className="p-3">Do ✅</th>
                  <th className="p-3">Don’t ❌</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-t border-slate-700">
                  <td className="p-3">
                    “You pay the first ₹10k — that’s your deductible — then
                    insurance steps in.”
                  </td>
                  <td className="p-3">
                    “Per policy clause 4.2.1 deductible shall be applicable
                    hereto.”
                  </td>
                </tr>
                <tr className="border-t border-slate-700">
                  <td className="p-3">
                    “If you switch, some waiting periods may reset for certain
                    benefits — we’ll show which ones.”
                  </td>
                  <td className="p-3">
                    “Hurry!!! Port now before you regret it!!!”
                  </td>
                </tr>
                <tr className="border-t border-slate-700">
                  <td className="p-3">
                    “We’re not legal advice — we translate your policy; a pro
                    can sign off on edge cases.”
                  </td>
                  <td className="p-3">
                    “We guarantee your claim will be approved 100%.”
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
