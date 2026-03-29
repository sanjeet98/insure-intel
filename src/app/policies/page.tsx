"use client";

import { AppShell } from "@/components/insure/AppShell";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Loader2, Upload, Sparkles } from "lucide-react";

type PolicyRow = {
  id: string;
  title: string;
  policy_type: string | null;
  insurer: string | null;
  ai_summary: string | null;
  created_at: string;
};

export default function PoliciesPage() {
  const [policies, setPolicies] = useState<PolicyRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    const res = await fetch("/api/policies");
    if (res.status === 401) {
      setPolicies([]);
      setLoading(false);
      return;
    }
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to load");
      setLoading(false);
      return;
    }
    setPolicies(data.policies ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function onUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const file = fd.get("file");
    if (!(file instanceof File) || file.size === 0) {
      setError("Choose a PDF first.");
      return;
    }
    setUploading(true);
    try {
      const res = await fetch("/api/policies/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
        return;
      }
      form.reset();
      await load();
    } finally {
      setUploading(false);
    }
  }

  return (
    <AppShell title="Your policies">
      <div className="grid gap-10 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-700/80 bg-slate-900/50 p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <Upload className="h-5 w-5 text-cyan-400" />
            Upload a policy PDF
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            We extract text, store the file in your Supabase bucket, and (with{" "}
            <code className="rounded bg-slate-800 px-1">OPENAI_API_KEY</code>)
            generate a structured summary.
          </p>
          <form className="mt-6 space-y-4" onSubmit={onUpload}>
            <div>
              <label className="text-xs font-medium text-slate-400">
                Title
              </label>
              <input
                name="title"
                placeholder="e.g. Family floater 2025"
                className="mt-1 w-full rounded-xl border border-slate-600 bg-slate-950/80 px-3 py-2 text-sm text-white placeholder:text-slate-600"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium text-slate-400">
                  Type
                </label>
                <input
                  name="policy_type"
                  placeholder="Health, Motor…"
                  className="mt-1 w-full rounded-xl border border-slate-600 bg-slate-950/80 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-400">
                  Insurer
                </label>
                <input
                  name="insurer"
                  placeholder="Optional"
                  className="mt-1 w-full rounded-xl border border-slate-600 bg-slate-950/80 px-3 py-2 text-sm text-white"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400">
                PDF file
              </label>
              <input
                name="file"
                type="file"
                accept="application/pdf"
                required
                className="mt-1 w-full text-sm text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-600 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white"
              />
            </div>
            {error && (
              <p className="text-sm text-rose-400" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={uploading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 py-3 text-sm font-semibold text-white shadow-lg disabled:opacity-60 sm:w-auto sm:px-8"
            >
              {uploading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Parsing &amp; analyzing…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Upload &amp; analyze
                </>
              )}
            </button>
          </form>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">Saved policies</h2>
          {loading ? (
            <div className="mt-6 flex items-center gap-2 text-slate-400">
              <Loader2 className="h-5 w-5 animate-spin" />
              Loading…
            </div>
          ) : policies.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              No policies yet — upload a PDF to see AI analysis here.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {policies.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/policies/${p.id}`}
                    className="block rounded-2xl border border-slate-700/80 bg-slate-900/40 p-4 transition hover:border-cyan-500/40"
                  >
                    <p className="font-medium text-white">{p.title}</p>
                    <p className="text-xs text-slate-500">
                      {[p.policy_type, p.insurer].filter(Boolean).join(" · ") ||
                        "Policy"}
                    </p>
                    {p.ai_summary && (
                      <p className="mt-2 line-clamp-2 text-sm text-slate-400">
                        {p.ai_summary}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </AppShell>
  );
}
