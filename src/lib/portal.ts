export const PORTAL_PROJECTS_URL = "https://zkpass-new-portal.vercel.app/projects";

export interface PortalSchema {
  id: string;
  name: string;
  category: string;
  description: string;
  portalUrl: string;
  painPointKeywords: string[];
}

/** Pre-built schemas available on the zkTLS developer portal */
export const PORTAL_SCHEMAS: PortalSchema[] = [
  {
    id: "acra-corporate-registry",
    name: "Singapore ACRA Corporate Registry",
    category: "Compliance & KYC",
    description:
      "Verify Singapore company registration data directly from ACRA — no third-party API vendor required.",
    portalUrl: PORTAL_PROJECTS_URL,
    painPointKeywords: ["acra", "kyc", "trade finance", "corporate registry", "singapore"],
  },
  {
    id: "ofac-sanctions-screening",
    name: "US Treasury OFAC Sanctions Screening",
    category: "Compliance & RWA",
    description:
      "Pull OFAC SDN list data from treasury.gov with verifiable freshness and integrity proofs.",
    portalUrl: PORTAL_PROJECTS_URL,
    painPointKeywords: ["ofac", "sanctions", "rwa", "collateral", "treasury"],
  },
  {
    id: "maritime-vessel-registry",
    name: "Maritime Vessel & Port Registry",
    category: "Logistics & Supply Chain",
    description:
      "Verify vessel ownership and port authority records directly from official maritime registries.",
    portalUrl: PORTAL_PROJECTS_URL,
    painPointKeywords: ["vessel", "maritime", "port", "lloyd", "logistics", "shipping"],
  },
  {
    id: "coinbase-balance-verification",
    name: "Coinbase Balance Verification",
    category: "DeFi & Lending",
    description:
      "Prove crypto account balances for credit scoring and underwriting — no exchange API integration.",
    portalUrl: PORTAL_PROJECTS_URL,
    painPointKeywords: ["defi", "lending", "credit scoring", "coinbase", "crypto balance"],
  },
  {
    id: "bank-statement-verification",
    name: "Bank Statement Verification",
    category: "FinTech & Lending",
    description:
      "Fetch and verify bank statement data via zkTLS without connecting to banking APIs.",
    portalUrl: PORTAL_PROJECTS_URL,
    painPointKeywords: ["bank statement", "underwriting", "lending", "fintech"],
  },
  {
    id: "weather-flood-monitoring",
    name: "Government Weather & Flood Data",
    category: "InsurTech",
    description:
      "Pull official meteorological and flood monitoring data with audit-ready integrity proofs.",
    portalUrl: PORTAL_PROJECTS_URL,
    painPointKeywords: ["weather", "flood", "parametric", "insurance", "climate"],
  },
];

export function getPortalSchemaById(id: string): PortalSchema | undefined {
  return PORTAL_SCHEMAS.find((schema) => schema.id === id);
}

export const PORTAL_CTA =
  "You can view and test our live verification schemas directly on our developer portal here:";

export function buildPortalCta(schemaName?: string): string {
  if (schemaName) {
    return `${PORTAL_CTA} ${PORTAL_PROJECTS_URL}\n\nLook for the "${schemaName}" schema — it's ready to test with your own data.`;
  }
  return `${PORTAL_CTA} ${PORTAL_PROJECTS_URL}`;
}
