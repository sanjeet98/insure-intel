import { AppShell } from "@/components/insure/AppShell";

const badges = [
  {
    name: "Policy Pro",
    emoji: "🎓",
    unlock: "Add 3+ policies with renewal dates verified.",
    perk: "Unlocks comparison shortcuts & PDF checklist.",
  },
  {
    name: "Claim Ninja",
    emoji: "🥷",
    unlock: "Complete a claim helper flow + upload at least one claim doc.",
    perk: "Priority tips on timelines & follow-up scripts.",
  },
  {
    name: "Risk Reducer",
    emoji: "📉",
    unlock:
      "Finish Coverage Health Check with score above 75 or act on 2 suggestions.",
    perk: "Quarterly mini-audit reminders, gentler nudges.",
  },
  {
    name: "Renewal Scout",
    emoji: "🔭",
    unlock: "Set renewal reminders 30 days ahead for all policies.",
    perk: "Early-bird renewal digest &amp; premium trend sparkline.",
  },
];

export default function BadgesPage() {
  return (
    <AppShell title="Badges & unlocks">
      <p className="max-w-xl text-sm text-slate-400">
        Light gamification — celebrate progress without turning insurance into a
        slot machine.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {badges.map((b) => (
          <li
            key={b.name}
            className="rounded-2xl border border-slate-700/80 bg-gradient-to-br from-slate-900/80 to-slate-950 p-5 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{b.emoji}</span>
              <div>
                <p className="font-bold text-white">{b.name}</p>
                <p className="text-xs text-slate-500">Badge</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-cyan-200/90">
              <span className="font-medium text-slate-400">Unlock:</span>{" "}
              {b.unlock}
            </p>
            <p className="mt-2 text-sm text-slate-400">
              <span className="font-medium text-slate-500">Perk:</span> {b.perk}
            </p>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
