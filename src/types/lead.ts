import { cn } from "@/lib/utils";

export type IntentScore = "high" | "medium" | "low";
export type LeadSource = "twitter" | "linkedin";

export interface LeadDiagnostic {
  bottleneck: string;
  solution: string;
  useCaseExample: string;
}

export interface PortalSchemaMatch {
  id: string;
  name: string;
  category: string;
  description: string;
  portalUrl: string;
  matchRationale: string;
}

export interface Lead {
  id: string;
  companyName: string;
  contactName: string;
  contactTitle: string;
  industry: string;
  source: LeadSource;
  intentScore: IntentScore;
  discoveredAt: string;
  sourceContent: {
    platform: LeadSource;
    author: string;
    handle: string;
    postedAt: string;
    text: string;
    url: string;
  };
  companyProfile: {
    description: string;
    size: string;
    location: string;
    website: string;
  };
  diagnostic: LeadDiagnostic;
  portalSchema: PortalSchemaMatch;
  outreachMessage: {
    subject: string;
    body: string;
  };
}

export function getIntentScoreLabel(score: IntentScore): string {
  const labels: Record<IntentScore, string> = {
    high: "High",
    medium: "Medium",
    low: "Low",
  };
  return labels[score];
}

export function getIntentScoreColor(score: IntentScore): string {
  return cn({
    "bg-emerald-100 text-emerald-800 border-emerald-200": score === "high",
    "bg-amber-100 text-amber-800 border-amber-200": score === "medium",
    "bg-slate-100 text-slate-600 border-slate-200": score === "low",
  });
}

export function getSourceLabel(source: LeadSource): string {
  return source === "twitter" ? "Twitter / X" : "LinkedIn";
}
