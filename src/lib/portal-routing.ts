import { getPortalSchemaById, PORTAL_PROJECTS_URL, type PortalSchema } from "@/lib/portal";

export const HULIN_REFERENCE_CASE =
  "HULIN vessel verification at Rotterdam — they had the same multi-vendor registry mess, cut verification from 6 weeks to same-day using tamper-proof HTTPS extraction";

export const HULIN_PORTAL_LINK = PORTAL_PROJECTS_URL;

/** Industry → default portal schema ID */
const INDUSTRY_SCHEMA_MAP: { keywords: string[]; schemaId: string }[] = [
  {
    keywords: ["defi", "lending", "credit scoring", "fintech"],
    schemaId: "coinbase-balance-verification",
  },
  {
    keywords: ["rwa", "real world asset", "tokenization", "collateral"],
    schemaId: "ofac-sanctions-screening",
  },
  {
    keywords: ["logistics", "freight", "maritime", "shipping", "vessel", "supply chain"],
    schemaId: "maritime-vessel-registry",
  },
  {
    keywords: ["insur", "parametric", "climate risk"],
    schemaId: "weather-flood-monitoring",
  },
  {
    keywords: ["trade finance", "kyc", "compliance", "finance"],
    schemaId: "acra-corporate-registry",
  },
];

export function isMaritimeOrLogisticsIndustry(industry: string): boolean {
  const lower = industry.toLowerCase();
  return ["logistics", "freight", "maritime", "shipping", "vessel"].some((k) =>
    lower.includes(k)
  );
}

export function matchSchemaByIndustry(industry: string): PortalSchema | undefined {
  const lower = industry.toLowerCase();

  for (const { keywords, schemaId } of INDUSTRY_SCHEMA_MAP) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return getPortalSchemaById(schemaId);
    }
  }

  return getPortalSchemaById("acra-corporate-registry");
}

export interface PortalRoutingContext {
  schema: PortalSchema;
  portalUrl: string;
  includeHulinReference: boolean;
  hulinSnippet: string | null;
  ctaTemplate: string;
}

export function resolvePortalRoutingContext(industry: string, schemaName: string): PortalRoutingContext {
  const matched = matchSchemaByIndustry(industry);
  const schema = matched ?? getPortalSchemaById("acra-corporate-registry")!;
  const includeHulin = isMaritimeOrLogisticsIndustry(industry);

  return {
    schema,
    portalUrl: PORTAL_PROJECTS_URL,
    includeHulinReference: includeHulin,
    hulinSnippet: includeHulin ? HULIN_REFERENCE_CASE : null,
    ctaTemplate: `We open-sourced the "${schemaName}" config on our project portal — test it with live data: ${PORTAL_PROJECTS_URL}`,
  };
}

export function buildDynamicCta(schemaName: string, industry: string): string {
  const ctx = resolvePortalRoutingContext(industry, schemaName);
  let cta = ctx.ctaTemplate;

  if (ctx.includeHulinReference && ctx.hulinSnippet) {
    cta = `${ctx.hulinSnippet}. ${cta}`;
  }

  return cta;
}
