import { NextResponse } from "next/server";

type Body = {
  incident?: string;
  policyType?: string;
  hospitalized?: string;
  reportedOnTime?: string;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const incident = body.incident ?? "";
  const policyType = body.policyType ?? "";
  const hospitalized = body.hospitalized ?? "";
  const reportedOnTime = body.reportedOnTime ?? "";

  let verdict: string;
  let approx: string;
  let steps: string[];

  if (incident === "dui") {
    verdict = "Likely no — driving under influence is almost always excluded.";
    approx = "₹0 (expect rejection if facts show DUI).";
    steps = [
      "Be honest with the insurer — misrepresentation can void future claims.",
      "Collect FIR / spot panchnama if applicable.",
      "Ask insurer for written exclusion reference.",
    ];
  } else if (policyType === "none") {
    verdict = "We need a policy on file — can’t tell yet.";
    approx = "Unknown until we know deductibles & sum insured.";
    steps = [
      "Add your policy in Insure Intel.",
      "Upload policy PDF + ID card.",
    ];
  } else if (reportedOnTime === "no") {
    verdict =
      "Maybe — late intimation can complicate things (not always fatal).";
    approx = "Depends on damage assessment & whether delay is excused.";
    steps = [
      "File claim today with reason for delay.",
      "Submit photos, FIR if third-party injury, bills / estimates.",
    ];
  } else if (incident === "health" || policyType === "health") {
    verdict =
      hospitalized === "yes"
        ? "Often yes for covered in-patient treatment — subject to waiting periods & exclusions."
        : "OPD-only may fall outside base cover unless you have an OPD rider.";
    approx =
      hospitalized === "yes"
        ? "Typically: approved bill minus deductible & co-pay (illustrative only)."
        : "Check OPD rider limits — otherwise out-of-pocket.";
    steps = [
      "Send pre-auth / cashless request to network hospital if planned. 🏥",
      "Keep discharge summary, all bills, payment receipts.",
      "File within insurer’s claim window from discharge.",
    ];
  } else if (incident === "theft" || policyType === "home") {
    verdict =
      "If police report + inventory match policy, theft claims can proceed — subject to item limits.";
    approx = "As per invoice / valuation minus policy excess.";
    steps = [
      "Lodge FIR promptly; get copy for insurer.",
      "List stolen items with approximate age & value.",
      "Prevent further loss — reasonable repairs allowed.",
    ];
  } else {
    verdict =
      "Motor comprehensive: accidental damage claims usually move forward after survey (minus excess).";
    approx =
      "Repair as per approved estimate from network garage — minus policy excess.";
    steps = [
      "Intimate insurer within policy window (often 24–48h). 📞",
      "Photos of damage, RC, driving licence, FIR if injury/third party.",
      "Get surveyor visit before repairs if required.",
    ];
  }

  return NextResponse.json({
    canYouClaim: verdict,
    approxHowMuch: approx,
    stepsToFile: steps,
    friendlyNote:
      "We’re on your side emotionally — legally, your policy PDF is the boss. 🤝",
  });
}
