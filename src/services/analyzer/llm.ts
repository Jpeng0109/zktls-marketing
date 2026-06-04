import { applyJargonFilter } from "@/lib/jargon-filter";
import { isMaritimeOrLogisticsIndustry, resolvePortalRoutingContext } from "@/lib/portal-routing";
import {
  buildOutreachFromFunnel,
  injectIceBreaker,
  rewriteOutreachMessage,
} from "@/services/analyzer/copywriter";
import { buildOutreachUserPrompt, COPYWRITING_SYSTEM_PROMPT } from "@/services/analyzer/prompts";
import type { RewriteMode } from "@/services/analyzer";
import type { Lead } from "@/types/lead";

export type LlmProvider = "openai" | "anthropic";

export interface GenerateOutreachParams {
  lead: Lead;
  iceBreaker?: string;
  mode?: RewriteMode | "generate";
}

export interface GenerateOutreachResult {
  subject: string;
  body: string;
  source: "llm" | "local";
  provider?: LlmProvider;
  matchedSchemaId?: string;
  includeHulinReference?: boolean;
}

function resolveProvider(): LlmProvider | null {
  const forced = process.env.LLM_PROVIDER?.toLowerCase();
  if (forced === "openai" && process.env.OPENAI_API_KEY) return "openai";
  if (forced === "anthropic" && process.env.ANTHROPIC_API_KEY) return "anthropic";
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  return null;
}

function buildIceBreakerInstruction(iceBreaker?: string, firstName?: string): string {
  if (!iceBreaker?.trim()) return "";

  return `

HUMAN PERSONALIZATION (mandatory):
Blend this ice-breaker seamlessly as the OPENING of the first paragraph after "Hi ${firstName},":
"${iceBreaker.trim()}"
Preserve exact meaning. Then continue pain analysis in the SAME paragraph. No generic openers before it.`;
}

async function callOpenAi(system: string, user: string): Promise<string> {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenAI error: ${response.status} ${error}`);
  }

  const data = (await response.json()) as {
    choices: Array<{ message: { content: string } }>;
  };
  return data.choices[0]?.message?.content ?? "";
}

async function callAnthropic(system: string, user: string): Promise<string> {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY ?? "",
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-20250514",
      max_tokens: 1024,
      temperature: 0.7,
      system,
      messages: [{ role: "user", content: user }],
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Anthropic error: ${response.status} ${error}`);
  }

  const data = (await response.json()) as {
    content: Array<{ type: string; text: string }>;
  };
  const textBlock = data.content.find((block) => block.type === "text");
  return textBlock?.text ?? "";
}

function parseLlmJson(raw: string): { subject: string; body: string } {
  const trimmed = raw.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  const parsed = JSON.parse(jsonMatch?.[0] ?? trimmed) as { subject?: string; body?: string };

  if (!parsed.subject || !parsed.body) {
    throw new Error("LLM response missing subject or body");
  }

  return {
    subject: applyJargonFilter(parsed.subject.trim()),
    body: applyJargonFilter(parsed.body.trim()),
  };
}

function generateLocally(params: GenerateOutreachParams): GenerateOutreachResult {
  const { lead, iceBreaker, mode = "generate" } = params;
  const firstName = lead.contactName.split(" ")[0];
  const routing = resolvePortalRoutingContext(lead.industry, lead.portalSchema.name);

  let draft =
    mode === "generate"
      ? buildOutreachFromFunnel(lead, {
          ...lead.portalSchema,
          name: routing.schema.name,
          id: routing.schema.id,
        })
      : rewriteOutreachMessage(lead, mode);

  if (iceBreaker?.trim()) {
    draft = {
      ...draft,
      body: injectIceBreaker(draft.body, iceBreaker, firstName),
    };
  }

  return {
    ...draft,
    source: "local",
    matchedSchemaId: routing.schema.id,
    includeHulinReference: routing.includeHulinReference,
  };
}

export async function generateOutreach(
  params: GenerateOutreachParams
): Promise<GenerateOutreachResult> {
  const { lead, iceBreaker, mode = "generate" } = params;
  const firstName = lead.contactName.split(" ")[0];
  const routing = resolvePortalRoutingContext(lead.industry, lead.portalSchema.name);
  const includeHulin = isMaritimeOrLogisticsIndustry(lead.industry);

  const provider = resolveProvider();
  if (!provider) {
    return generateLocally(params);
  }

  const modeInstruction =
    mode !== "generate" ? `\nRewrite mode: ${mode}. Apply reverse jargon filter.` : "";

  const system = `${COPYWRITING_SYSTEM_PROMPT}

Return ONLY valid JSON: {"subject":"...","body":"..."}`;

  const user = `${buildOutreachUserPrompt({
    contactName: lead.contactName,
    companyName: lead.companyName,
    industry: lead.industry,
    sourceText: lead.sourceContent.text,
    bottleneck: lead.diagnostic.bottleneck,
    schemaName: routing.schema.name,
    schemaDescription: routing.schema.description,
    includeHulinReference: includeHulin,
  })}${buildIceBreakerInstruction(iceBreaker, firstName)}${modeInstruction}`;

  try {
    const raw =
      provider === "openai"
        ? await callOpenAi(system, user)
        : await callAnthropic(system, user);

    let parsed = parseLlmJson(raw);

    if (iceBreaker?.trim()) {
      parsed = {
        ...parsed,
        body: injectIceBreaker(parsed.body, iceBreaker, firstName),
      };
    }

    return {
      ...parsed,
      source: "llm",
      provider,
      matchedSchemaId: routing.schema.id,
      includeHulinReference: includeHulin,
    };
  } catch {
    return generateLocally(params);
  }
}
