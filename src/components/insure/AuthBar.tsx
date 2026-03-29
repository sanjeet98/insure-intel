"use client";

import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { FileText, LogIn, LogOut, MessageCircle } from "lucide-react";

export function AuthBar() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const supabase = createClient();
  const [ready, setReady] = useState(() => supabase === null);

  useEffect(() => {
    if (!supabase) return;
    let cancelled = false;
    supabase.auth.getUser().then(({ data }) => {
      if (!cancelled) {
        setUser(data.user);
        setReady(true);
      }
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [supabase]);

  async function signOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    router.refresh();
    setUser(null);
  }

  if (!ready) {
    return (
      <span className="h-8 w-20 animate-pulse rounded-full bg-slate-800" />
    );
  }

  if (!supabase) {
    return (
      <span className="text-xs text-amber-500/90" title="Configure Supabase env">
        No Supabase env
      </span>
    );
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-600 px-3 py-1.5 text-sm text-slate-200 hover:border-cyan-500/50 hover:text-white"
      >
        <LogIn className="h-4 w-4" />
        Sign in
      </Link>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <Link
        href="/policies"
        className="hidden items-center gap-1 rounded-full px-2 py-1 text-xs text-slate-400 hover:text-cyan-200 sm:inline-flex"
      >
        <FileText className="h-3.5 w-3.5" />
        Policies
      </Link>
      <Link
        href="/chat"
        className="hidden items-center gap-1 rounded-full px-2 py-1 text-xs text-slate-400 hover:text-cyan-200 sm:inline-flex"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        AI chat
      </Link>
      <span className="max-w-[140px] truncate text-xs text-slate-500">
        {user.email}
      </span>
      <button
        type="button"
        onClick={() => void signOut()}
        className="inline-flex items-center gap-1 rounded-full border border-slate-600 px-2 py-1 text-xs text-slate-300 hover:bg-slate-800"
      >
        <LogOut className="h-3.5 w-3.5" />
        Out
      </button>
    </div>
  );
}
