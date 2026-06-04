export interface AnalysisResult {
  bottleneck: string;
  solution: string;
  useCaseExample: string;
  intentScore: "high" | "medium" | "low";
  matchedSchemaId: string;
  matchedSchemaRationale: string;
  outreachSubject: string;
  outreachBody: string;
}

export type RewriteMode = "technical" | "business" | "shorter";

export {
  ANALYSIS_SYSTEM_PROMPT,
  COPYWRITING_SYSTEM_PROMPT,
  PROMPT_RULE,
  REWRITE_PROMPTS,
  buildOutreachUserPrompt,
} from "./prompts";

export {
  buildOutreachFromFunnel,
  buildPeerBody,
  buildPeerSubject,
  injectIceBreaker,
  rewriteOutreachMessage,
} from "./copywriter";

export { generateOutreach } from "./llm";
export type { GenerateOutreachParams, GenerateOutreachResult, LlmProvider } from "./llm";

export { applyJargonFilter, JARGON_FILTER_PROMPT, BANNED_JARGON } from "@/lib/jargon-filter";
export {
  resolvePortalRoutingContext,
  matchSchemaByIndustry,
  isMaritimeOrLogisticsIndustry,
  HULIN_REFERENCE_CASE,
} from "@/lib/portal-routing";
