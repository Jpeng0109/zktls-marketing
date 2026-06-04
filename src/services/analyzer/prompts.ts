import { JARGON_FILTER_PROMPT } from "@/lib/jargon-filter";
import { PORTAL_PROJECTS_URL } from "@/lib/portal";
import { HULIN_REFERENCE_CASE } from "@/lib/portal-routing";

/**
 * Core copywriting rules — peer engineering notes, B2B white-label tone.
 */
export const PROMPT_RULE = `
1. SUBJECT = human peer-to-peer engineering note. Never a sales pitch.
   - Good: "Quick question re: ACRA API lag"
   - Good: "re: counterparty registry lag (no vendor API)"
   - Bad: "Live ACRA verification schema"
   - Bad: product launch language or em-dash marketing

2. BODY TONE = sharp, conversational, written by a compliance/finance peer — NOT an AI bot.
   - Do NOT mechanically recap or quote the scraped tweet/post
   - Do NOT use: "Saw your post", "Came across your note", "Good news:", "Your point hit home"
   - Infer pain indirectly — speak to the underlying mess, not their exact words
   - Short sentences. No filler.

3. BODY STRUCTURE (first paragraph after "Hi {FirstName},"):
   a) IF human ice-breaker provided → blend it seamlessly as the OPENING of the first paragraph (exact meaning preserved). Then continue pain analysis in the SAME paragraph.
   b) ELSE → open with sharp pain observation (1 sentence), then shared fix in same paragraph
   c) Second paragraph: Portal CTA — MUST embed: ${PORTAL_PROJECTS_URL}
      Reference the matched schema by name. Frame as: "open-sourced the {Schema} config on our project portal"
   d) IF Maritime/Logistics industry → weave in: "${HULIN_REFERENCE_CASE}" as social proof before the portal CTA
   e) Soft close — "Let me know what you think". NO meeting/demo/call asks.

4. DYNAMIC PORTAL MAPPING:
   - Supply Chain Finance / KYC → Singapore ACRA Corporate Registry schema
   - RWA / Tokenization → US Treasury OFAC Sanctions Screening schema
   - Maritime / Logistics / Freight → Maritime Vessel & Port Registry schema (+ HULIN reference)
   - DeFi / Lending / Credit Scoring → Coinbase Balance Verification schema
   - InsurTech / Parametric → Government Weather & Flood Data schema
   Portal base URL: ${PORTAL_PROJECTS_URL}

5. Length: 80–120 words unless rewrite mode says shorter.
`.trim();

export const COPYWRITING_SYSTEM_PROMPT = `You are a senior B2B infrastructure operator writing a 1:1 note to a peer — not marketing, not SDR outreach, not crypto Twitter.

${PROMPT_RULE}

${JARGON_FILTER_PROMPT}`;

export const ANALYSIS_SYSTEM_PROMPT = `You are a B2B growth analyst for tamper-proof data verification infrastructure.

Analyze the prospect signal and return:
1. bottleneck — Their Web2 data verification pain (specific, not generic)
2. solution — How zero-API verification solves it (plain B2B language, no crypto jargon)
3. useCaseExample — A relevant reference case (e.g., HULIN vessel at Rotterdam for maritime)
4. intentScore — "high" | "medium" | "low"
5. matchedSchemaId — ID of the best-matching pre-built portal schema
6. matchedSchemaRationale — Why this schema fits their pain point`;

export const REWRITE_PROMPTS: Record<"technical" | "business" | "shorter", string> = {
  technical:
    "Style: Technical. Add tamper-proof HTTPS extraction detail. Still peer tone. Portal URL mandatory. No meeting ask. Apply jargon filter.",
  business:
    "Style: Financial Cost. Emphasize reducing compliance operational lag and preventing fraud/forgery. Portal URL mandatory. No meeting ask.",
  shorter:
    "Style: Shorter. Under 60 words. Pain → fix → portal URL → soft close. No tweet recap.",
};

export function buildOutreachUserPrompt(params: {
  contactName: string;
  companyName: string;
  industry: string;
  sourceText: string;
  bottleneck: string;
  schemaName: string;
  schemaDescription: string;
  includeHulinReference: boolean;
}): string {
  const hulinInstruction = params.includeHulinReference
    ? `\nMANDATORY: Include the HULIN vessel verification at Rotterdam reference case as social proof (link conceptually to portal: ${PORTAL_PROJECTS_URL}).`
    : "";

  return `Write outreach JSON for:

Contact: ${params.contactName} at ${params.companyName}
Industry: ${params.industry}
Their signal (do NOT quote back): "${params.sourceText}"
Underlying pain: ${params.bottleneck}
Matched portal schema: ${params.schemaName} — ${params.schemaDescription}
Portal URL (must appear in body): ${PORTAL_PROJECTS_URL}${hulinInstruction}

Subject = engineering note. Body = sharp B2B peer tone. Embed portal URL + schema name in CTA.`;
}

export function buildIceBreakerUserAddendum(iceBreaker: string, firstName: string): string {
  return `

HUMAN ICE-BREAKER (mandatory — blend into FIRST PARAGRAPH opening):
"${iceBreaker.trim()}"
After "Hi ${firstName},", open the first paragraph with this exact human context (light edit OK, meaning must stay). Then continue with pain analysis in the same paragraph. Do NOT add generic openers before it.`;
}
