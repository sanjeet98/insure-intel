import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { parsePdfBuffer } from "@/lib/pdf/parsePdf";
import { analyzePolicyText } from "@/lib/ai/openai";
import { randomUUID } from "crypto";

export const runtime = "nodejs";
export const maxDuration = 120;

const MAX_BYTES = 8 * 1024 * 1024;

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

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const file = formData.get("file");
  const title = String(formData.get("title") || "").trim() || "Untitled policy";
  const policyType = String(formData.get("policy_type") || "").trim() || null;
  const insurer = String(formData.get("insurer") || "").trim() || null;

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 });
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "File too large (max 8 MB)" },
      { status: 400 },
    );
  }

  const mime = file.type || "";
  if (mime !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    return NextResponse.json({ error: "Only PDF files are supported" }, { status: 400 });
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  let rawText: string;
  try {
    rawText = await parsePdfBuffer(buffer);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Parse failed";
    return NextResponse.json(
      { error: `Could not read PDF: ${msg}` },
      { status: 422 },
    );
  }

  if (!rawText || rawText.length < 40) {
    return NextResponse.json(
      {
        error:
          "Extracted almost no text — try a text-based PDF or another copy.",
      },
      { status: 422 },
    );
  }

  const storagePath = `${user.id}/${randomUUID()}.pdf`;
  const { error: uploadError } = await supabase.storage
    .from("policies")
    .upload(storagePath, buffer, {
      contentType: "application/pdf",
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json(
      { error: uploadError.message },
      { status: 500 },
    );
  }

  const analysis = await analyzePolicyText(rawText, title);

  const { data: inserted, error: insertError } = await supabase
    .from("policies")
    .insert({
      user_id: user.id,
      title,
      policy_type: policyType,
      insurer,
      storage_path: storagePath,
      raw_text: rawText.slice(0, 500_000),
      ai_summary: analysis?.summary ?? null,
      ai_analysis: analysis
        ? {
            covered: analysis.covered,
            exclusions: analysis.exclusions,
            claimTips: analysis.claimTips,
            keyTerms: analysis.keyTerms,
          }
        : null,
      updated_at: new Date().toISOString(),
    })
    .select("id")
    .single();

  if (insertError) {
    await supabase.storage.from("policies").remove([storagePath]);
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({
    id: inserted?.id,
    aiUsed: Boolean(analysis),
    preview: rawText.slice(0, 400),
  });
}
