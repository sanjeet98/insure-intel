"use client";

import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function LoginInner() {
  const params = useSearchParams();
  const next = params.get("next") || "/policies";
  const err = params.get("error");
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function signInGoogle() {
    if (!supabase) return;
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        queryParams: { access_type: "offline", prompt: "consent" },
      },
    });
    if (error) {
      setLoading(false);
      alert(error.message);
    }
  }

  const missingEnv = !supabase;

  return (
    <div className="bg-mesh flex min-h-dvh flex-col items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-700/80 bg-slate-900/70 p-8 shadow-2xl">
        <p className="text-center text-3xl">🛡️</p>
        <h1 className="mt-4 text-center text-2xl font-bold text-white">
          Sign in to Insure Intel
        </h1>
        <p className="mt-2 text-center text-sm text-slate-400">
          Use Google to sync policies securely with Supabase.
        </p>

        {missingEnv && (
          <div className="mt-6 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-100">
            Copy{" "}
            <code className="rounded bg-slate-800 px-1">.env.example</code> to{" "}
            <code className="rounded bg-slate-800 px-1">.env.local</code> and set{" "}
            <code className="rounded bg-slate-800 px-1">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            and{" "}
            <code className="rounded bg-slate-800 px-1">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>
            .
          </div>
        )}

        {err && (
          <p className="mt-4 text-center text-sm text-rose-400">
            {decodeURIComponent(err)}
          </p>
        )}

        <button
          type="button"
          onClick={() => void signInGoogle()}
          disabled={loading || missingEnv}
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-white py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-slate-100 disabled:opacity-50"
        >
          {loading ? "Redirecting…" : "Continue with Google"}
        </button>

        <Link
          href="/"
          className="mt-6 block text-center text-sm text-slate-500 hover:text-slate-300"
        >
          ← Back home
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="bg-mesh min-h-dvh" />}>
      <LoginInner />
    </Suspense>
  );
}
