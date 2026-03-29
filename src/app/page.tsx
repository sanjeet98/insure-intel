import Link from "next/link";
import { ArrowRight, Shield } from "lucide-react";

const tiles = [
  {
    href: "/login",
    emoji: "🔐",
    title: "Sign in (Google)",
    desc: "Supabase auth — then upload policies & AI chat.",
  },
  {
    href: "/policies",
    emoji: "📎",
    title: "Policies + PDF AI",
    desc: "Upload PDFs, extract text, structured AI summary.",
  },
  {
    href: "/chat",
    emoji: "🤖",
    title: "AI terms chat",
    desc: "Ask jargon questions; optional policy context.",
  },
  {
    href: "/onboarding",
    emoji: "🎯",
    title: "Playful onboarding",
    desc: "Life stage → suggested coverage with emojis.",
  },
  {
    href: "/welcome",
    emoji: "👋",
    title: "3-step welcome tour",
    desc: "Policies, coverage, claim tips — with progress dots.",
  },
  {
    href: "/dashboard",
    emoji: "📊",
    title: "Home dashboard",
    desc: "Coverage score, renewals, risk alerts.",
  },
  {
    href: "/learn/health",
    emoji: "💬",
    title: "Health guide (chat)",
    desc: "Deductible, co-pay, waiting period — plain English.",
  },
  {
    href: "/policy/sixty",
    emoji: "⏱️",
    title: "Policy in 60 seconds",
    desc: "Covered / not covered / when to claim.",
  },
  {
    href: "/claim",
    emoji: "🧾",
    title: "Claim helper",
    desc: "Questions → can claim? amount? steps.",
  },
  {
    href: "/claim/scenario",
    emoji: "🏍️",
    title: "Bike accident scenario",
    desc: "Do’s & don’ts in a friendly Q&A chat.",
  },
  {
    href: "/notifications",
    emoji: "🔔",
    title: "Sample nudges",
    desc: "Renewals, docs, coverage — fun, not naggy.",
  },
  {
    href: "/badges",
    emoji: "🏅",
    title: "Badges & unlocks",
    desc: "Policy Pro, Claim Ninja, Risk Reducer.",
  },
  {
    href: "/coverage-quiz",
    emoji: "✅",
    title: "Coverage Health Check",
    desc: "Score + suggestions to optimize cover.",
  },
  {
    href: "/compare",
    emoji: "⚖️",
    title: "Keep vs switch",
    desc: "Neutral pros/cons comparison view.",
  },
  {
    href: "/style-guide",
    emoji: "✍️",
    title: "Microcopy style guide",
    desc: "Tone, emoji rules, financial term do/don’t.",
  },
];

export default function Home() {
  return (
    <div className="bg-mesh min-h-dvh">
      <header className="border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 text-xl shadow-lg shadow-violet-500/25">
              🛡️
            </span>
            <div>
              <p className="text-lg font-bold tracking-tight text-white">
                Insure Intel
              </p>
              <p className="text-xs text-slate-400">
                Policies you actually understand
              </p>
            </div>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-4 py-2 text-sm font-medium text-cyan-200 ring-1 ring-cyan-500/40 transition hover:bg-cyan-500/25"
          >
            Open app
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-slate-800/80 px-3 py-1 text-xs font-medium text-cyan-300 ring-1 ring-slate-700">
            <Shield className="h-3.5 w-3.5" />
            Full-stack demo (Next.js)
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Track health, life, motor, home &amp; gadget policies — and feel
            confident at claim time.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Pick a flow below. Everything uses a dark, responsive layout with
            rounded cards, gradients, and conversational copy (not salesy
            jargon).
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className="group flex h-full flex-col rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5 shadow-xl transition hover:border-cyan-500/40 hover:bg-slate-900/80"
              >
                <span className="text-2xl">{t.emoji}</span>
                <span className="mt-3 font-semibold text-white group-hover:text-cyan-200">
                  {t.title}
                </span>
                <span className="mt-1 flex-1 text-sm text-slate-400">
                  {t.desc}
                </span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cyan-400">
                  Open
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
