"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  Shield,
  MessageCircle,
  Menu,
  X,
  FileText,
  Bot,
} from "lucide-react";
import { useState } from "react";
import { AuthBar } from "@/components/insure/AuthBar";

const nav = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/policies", label: "Policies", icon: FileText },
  { href: "/chat", label: "AI chat", icon: Bot },
  { href: "/onboarding", label: "Onboard", icon: Sparkles },
  { href: "/learn/health", label: "Learn", icon: MessageCircle },
  { href: "/claim", label: "Claims", icon: Shield },
];

export function AppShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-mesh min-h-dvh flex flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold tracking-tight text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 text-lg shadow-lg shadow-cyan-500/20">
              🛡️
            </span>
            <span className="hidden sm:inline">Insure Intel</span>
          </Link>
          <nav className="hidden flex-1 flex-wrap items-center justify-center gap-1 md:flex">
            {nav.map(({ href, label, icon: Icon }) => {
              const active =
                pathname === href || pathname.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition-colors ${
                    active
                      ? "bg-slate-800 text-cyan-300"
                      : "text-slate-400 hover:bg-slate-800/80 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {label}
                </Link>
              );
            })}
            <Link
              href="/coverage-quiz"
              className="ml-2 rounded-full border border-slate-600 px-3 py-1.5 text-sm text-slate-300 hover:border-cyan-500/50 hover:text-cyan-200"
            >
              Health check
            </Link>
          </nav>
          <div className="hidden shrink-0 md:block">
            <AuthBar />
          </div>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-300 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <div className="border-t border-slate-800/80 bg-slate-950/95 px-4 py-3 md:hidden">
            <div className="flex flex-col gap-2">
              {nav.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-slate-200 hover:bg-slate-800"
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/coverage-quiz"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-cyan-300 hover:bg-slate-800"
              >
                Coverage Health Check
              </Link>
              <div className="border-t border-slate-800 pt-2">
                <AuthBar />
              </div>
            </div>
          </div>
        )}
      </header>

      {title && (
        <div className="mx-auto w-full max-w-6xl px-4 pt-6 md:px-6">
          <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            {title}
          </h1>
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6 md:py-8">
        {children}
      </main>

      <footer className="border-t border-slate-800/60 py-6 text-center text-xs text-slate-500">
        <p>
          Insure Intel helps you understand coverage — not replace professional
          advice.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link href="/style-guide" className="hover:text-slate-300">
            Voice &amp; microcopy
          </Link>
          <Link href="/compare" className="hover:text-slate-300">
            Compare policies
          </Link>
          <Link href="/badges" className="hover:text-slate-300">
            Badges
          </Link>
        </div>
      </footer>
    </div>
  );
}
