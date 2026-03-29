import OpenAI from "openai";

export function getOpenAI() {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  return new OpenAI({ apiKey: key });
}

export type PolicyAnalysis = {
  summary: string;
  covered: string[];
  exclusions: string[];
  claimTips: string[];
  keyTerms: { term: string; plainEnglish: string }[];
};

export async function analyzePolicyText(
  text: string,
  titleHint: string,
): Promise<PolicyAnalysis | null> {
  const openai = getOpenAI();
  if (!openai) return null;

  const excerpt = text.slice(0, 120_000);

  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `You are an insurance educator. Read policy text and return STRICT JSON with keys:
summary (string, 2-4 sentences, friendly non-salesy tone),
covered (array of short bullet strings),
exclusions (array of short bullet strings),
claimTips (array of practical steps),
keyTerms (array of {term, plainEnglish} for jargon like deductible, co-pay, waiting period).
If text is incomplete, infer cautiously and say what's missing in summary.
Title hint: ${titleHint}`,
      },
      {
        role: "user",
        content: excerpt,
      },
    ],
    temperature: 0.3,
  });

  const raw = completion.choices[0]?.message?.content;
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as PolicyAnalysis;
    if (!parsed.summary) return null;
    return {
      summary: parsed.summary,
      covered: Array.isArray(parsed.covered) ? parsed.covered : [],
      exclusions: Array.isArray(parsed.exclusions) ? parsed.exclusions : [],
      claimTips: Array.isArray(parsed.claimTips) ? parsed.claimTips : [],
      keyTerms: Array.isArray(parsed.keyTerms) ? parsed.keyTerms : [],
    };
  } catch {
    return null;
  }
}

export async function chatExplainTerms(
  messages: { role: "user" | "assistant"; content: string }[],
  policyExcerpt: string | null,
) {
  const openai = getOpenAI();
  if (!openai) {
    return {
      reply:
        "Add OPENAI_API_KEY to enable the AI guide. Meanwhile, check Learn → Health for basics.",
    };
  }

  const system = policyExcerpt
    ? `You are Insure Intel — a friendly, clear guide. Explain insurance terms in plain language with short examples and occasional relevant emoji (sparingly). Never guarantee claim approval. Ground answers in this policy excerpt when it helps (excerpt may be truncated):\n\n${policyExcerpt.slice(0, 24_000)}`
    : `You are Insure Intel — a friendly, clear guide. Explain insurance terms in plain language with short examples and occasional relevant emoji (sparingly). Never guarantee claim approval.`;

  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    messages: [
      { role: "system", content: system },
      ...messages.slice(-15).map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ],
    temperature: 0.5,
    max_tokens: 800,
  });

  const reply = completion.choices[0]?.message?.content?.trim();
  return { reply: reply ?? "Sorry — no response. Try again." };
}
