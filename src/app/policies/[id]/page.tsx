"use client";

import { AppShell } from "@/components/insure/AppShell";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2, Trash2 } from "lucide-react";

type Analysis = {
  covered?: string[];
  exclusions?: string[];
  claimTips?: string[];
  keyTerms?: { term: string; plainEnglish: string }[];
};

type PolicyDetail = {
  id: string;
  title: string;
  policy_type: string | null;
  insurer: string | null;
  ai_summary: string | null;
  ai_analysis: Analysis | null;
  raw_text: string | null;
  created_at: string;
};

export default function PolicyDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [policy, setPolicy] = useState<PolicyDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      const res = await fetch(`/api/policies/${id}`);
      const data = await res.json();
      if (!res.ok) {
        if (!cancelled) {
          setError(data.error || "Not found");
          setLoading(false);
        }
        return;
      }
      if (!cancelled) {
        setPolicy(data.policy);
        setLoading(false);
      }
    }
    void run();
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function remove() {
    if (!confirm("Delete this policy and its stored PDF?")) return;
    const res = await fetch(`/api/policies/${id}`, { method: "DELETE" });
    if (res.ok) window.location.href = "/policies";
  }

  if (loading) {
    return (
      <AppShell title="Policy">
        <div className="flex items-center gap-2 text-slate-400">
          <Loader2 className="h-6 w-6 animate-spin" />
          Loading…
        </div>
      </AppShell>
    );
  }

  if (error || !policy) {
    return (
      <AppShell title="Policy">
        <p className="text-rose-400">{error || "Not found"}</p>
        <Link href="/policies" className="mt-4 inline-block text-cyan-400">
          ← Back to policies
        </Link>
      </AppShell>
    );
  }

  const a = policy.ai_analysis;

  return (
    <AppShell title={policy.title}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-400">
          {[policy.policy_type, policy.insurer].filter(Boolean).join(" · ") ||
            "Policy detail"}
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/chat?policy=${policy.id}`}
            className="rounded-full bg-cyan-600/20 px-4 py-2 text-sm font-medium text-cyan-200 ring-1 ring-cyan-500/40"
          >
            Chat about this policy 💬
          </Link>
          <button
            type="button"
            onClick={() => void remove()}
            className="inline-flex items-center gap-1 rounded-full border border-rose-500/40 px-3 py-2 text-sm text-rose-300 hover:bg-rose-500/10"
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        </div>
      </div>

      {policy.ai_summary && (
        <section className="rounded-2xl border border-slate-700 bg-slate-900/50 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-cyan-400">
            AI summary
          </h2>
          <p className="mt-3 text-slate-200">{policy.ai_summary}</p>
        </section>
      )}

      {a && (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {a.covered && a.covered.length > 0 && (
            <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5">
              <h3 className="font-semibold text-emerald-300">Covered</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {a.covered.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
          )}
          {a.exclusions && a.exclusions.length > 0 && (
            <section className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-5">
              <h3 className="font-semibold text-rose-300">Exclusions</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {a.exclusions.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
          )}
          {a.claimTips && a.claimTips.length > 0 && (
            <section className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 md:col-span-2">
              <h3 className="font-semibold text-amber-300">Claim tips</h3>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-slate-300">
                {a.claimTips.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </section>
          )}
          {a.keyTerms && a.keyTerms.length > 0 && (
            <section className="rounded-2xl border border-violet-500/30 bg-violet-500/5 p-5 md:col-span-2">
              <h3 className="font-semibold text-violet-300">Key terms</h3>
              <dl className="mt-3 space-y-3 text-sm">
                {a.keyTerms.map((kt) => (
                  <div key={kt.term}>
                    <dt className="font-medium text-white">{kt.term}</dt>
                    <dd className="text-slate-400">{kt.plainEnglish}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      )}

      {!policy.ai_summary && (
        <p className="mt-8 text-sm text-slate-500">
          No AI summary stored — add{" "}
          <code className="rounded bg-slate-800 px-1">OPENAI_API_KEY</code> and
          re-upload, or check API logs.
        </p>
      )}

      {policy.raw_text && (
        <details className="mt-10 rounded-2xl border border-slate-700 bg-slate-950/50 p-4">
          <summary className="cursor-pointer text-sm font-medium text-slate-400">
            Extracted text (truncated preview)
          </summary>
          <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap break-words text-xs text-slate-500">
            {policy.raw_text.slice(0, 8000)}
            {policy.raw_text.length > 8000 ? "…" : ""}
          </pre>
        </details>
      )}
    </AppShell>
  );
}
