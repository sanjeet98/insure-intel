"use client";

import { AppShell } from "@/components/insure/AppShell";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Send } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

function ChatInner() {
  const params = useSearchParams();
  const initialPolicy = params.get("policy");
  const [policyId, setPolicyId] = useState<string | null>(initialPolicy);
  const [policies, setPolicies] = useState<{ id: string; title: string }[]>(
    [],
  );
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi — I’m your Insure Intel guide. Ask about deductibles, waiting periods, or anything in your uploaded policy. I won’t guarantee claims — I’ll explain clearly. 🤝",
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    void (async () => {
      const res = await fetch("/api/policies");
      if (!res.ok) return;
      const data = await res.json();
      const list = (data.policies ?? []).map(
        (p: { id: string; title: string }) => ({
          id: p.id,
          title: p.title,
        }),
      );
      setPolicies(list);
    })();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || sending) return;
    const nextUser: Msg = { role: "user", content: text };
    setInput("");
    setMessages((m) => [...m, nextUser]);
    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, nextUser],
          policyId: policyId || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            content: data.error || "Something went wrong.",
          },
        ]);
        return;
      }
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: "Network error — try again.",
        },
      ]);
    } finally {
      setSending(false);
    }
  }, [input, messages, policyId, sending]);

  return (
    <AppShell title="AI terms chat">
      <div className="mx-auto flex max-w-2xl flex-col" style={{ minHeight: "60vh" }}>
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <label className="text-xs text-slate-500">
            Ground answers in a policy (optional)
          </label>
          <select
            value={policyId ?? ""}
            onChange={(e) =>
              setPolicyId(e.target.value || null)
            }
            className="rounded-xl border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-white"
          >
            <option value="">General insurance help</option>
            {policies.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-900/40 p-4">
          {messages.map((m, i) => (
            <div
              key={`${i}-${m.role}`}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-cyan-700/30 text-slate-100 ring-1 ring-cyan-500/30"
                    : "bg-slate-800/90 text-slate-200 ring-1 ring-slate-700"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
          {sending && (
            <div className="flex justify-start text-slate-500">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form
          className="mt-4 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. What’s a waiting period in plain English?"
            className="flex-1 rounded-2xl border border-slate-600 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-600"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-600 to-violet-600 px-5 py-3 text-white disabled:opacity-50"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </AppShell>
  );
}

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <AppShell title="AI terms chat">
          <div className="text-slate-500">Loading…</div>
        </AppShell>
      }
    >
      <ChatInner />
    </Suspense>
  );
}
