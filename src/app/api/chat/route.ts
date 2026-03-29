import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { chatExplainTerms } from "@/lib/ai/openai";

export const runtime = "nodejs";
export const maxDuration = 60;

type Body = {
  messages?: { role: "user" | "assistant"; content: string }[];
  policyId?: string | null;
};

export async function POST(request: Request) {
  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 503 },
    );
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const messages = body.messages?.filter(
    (m) =>
      (m.role === "user" || m.role === "assistant") &&
      typeof m.content === "string" &&
      m.content.trim().length > 0,
  );

  if (!messages?.length) {
    return NextResponse.json({ error: "messages required" }, { status: 400 });
  }

  let policyExcerpt: string | null = null;
  if (body.policyId) {
    const { data: policy } = await supabase
      .from("policies")
      .select("raw_text, user_id")
      .eq("id", body.policyId)
      .maybeSingle();

    if (policy && policy.user_id === user.id && policy.raw_text) {
      policyExcerpt = policy.raw_text;
    }
  }

  const { reply } = await chatExplainTerms(messages, policyExcerpt);

  return NextResponse.json({ reply });
}
