import { AppShell } from "@/components/insure/AppShell";
import { Bell } from "lucide-react";

const messages = [
  {
    title: "Renewal peek-a-boo",
    body: "Your motor policy waves goodbye in 12 days — renew before it ghosts you. No stress, we saved your NCB letter spot. 🛵✨",
  },
  {
    title: "Doc drop reminder",
    body: "We’re missing your health policy schedule — upload it and we’ll stop guessing your room rent cap. Team tidy folder. 📎💚",
  },
  {
    title: "Coverage nudge",
    body: "Life cover at 4× income is brave — 10× is calmer for your crew. Not pressure; just math with a hug. 📈🤗",
  },
  {
    title: "Wellness streak",
    body: "You opened Insure Intel 3 days in a row — policy nerd status unlocked (the cool kind). Keep the streak for surprise tips. 🔥",
  },
];

export default function NotificationsPage() {
  return (
    <AppShell title="Sample nudges">
      <p className="max-w-xl text-sm text-slate-400">
        Fun, short, actionable — never a wall of shouty caps. Mix of emojis +
        motivational one-liners.
      </p>
      <ul className="mt-8 space-y-4">
        {messages.map((m) => (
          <li
            key={m.title}
            className="flex gap-4 rounded-2xl border border-slate-700/80 bg-slate-900/50 p-4 shadow-lg"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30">
              <Bell className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-white">{m.title}</p>
              <p className="mt-1 text-sm text-slate-300">{m.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
