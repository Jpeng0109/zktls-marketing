import { applyJargonFilter } from "@/lib/jargon-filter";
import {
  buildDynamicCta,
  isMaritimeOrLogisticsIndustry,
  resolvePortalRoutingContext,
} from "@/lib/portal-routing";
import { PORTAL_PROJECTS_URL } from "@/lib/portal";
import type { Lead, PortalSchemaMatch } from "@/types/lead";
import type { RewriteMode } from "./index";

export interface PeerCopyParams {
  firstName: string;
  painHook: string;
  sharedExperience: string;
  schemaShortName: string;
  teamType: string;
  industry: string;
  portalUrl?: string;
}

export function buildPeerSubject(topic: string, style: "question" | "idea" | "re" = "question"): string {
  if (style === "idea") return `Idea: ${topic}`;
  if (style === "re") return `re: ${topic}`;
  return `Quick question re: ${topic}`;
}

/** Blend ice-breaker seamlessly into the opening of the first paragraph */
export function injectIceBreaker(body: string, iceBreaker: string, firstName: string): string {
  const trimmed = iceBreaker.trim();
  if (!trimmed) return body;

  const greeting = `Hi ${firstName},`;
  const rest = body.startsWith(greeting)
    ? body.slice(greeting.length).replace(/^\s*\n+/, "")
    : body;

  const paragraphs = rest.split(/\n\n+/);
  const firstParagraph = paragraphs[0] ?? "";
  const remaining = paragraphs.slice(1).join("\n\n");

  const opener =
    trimmed.endsWith(".") || trimmed.endsWith("!") || trimmed.endsWith("?") ? trimmed : `${trimmed}.`;

  const blendedFirst = firstParagraph
    ? `${opener} ${firstParagraph.charAt(0).toLowerCase()}${firstParagraph.slice(1)}`
    : opener;

  const mergedBody = remaining ? `${blendedFirst}\n\n${remaining}` : blendedFirst;
  return `${greeting}\n\n${mergedBody}`;
}

function buildHulinBridge(industry: string): string {
  if (!isMaritimeOrLogisticsIndustry(industry)) return "";
  return "Same pattern we solved for HULIN vessel verification at Rotterdam — 6-week reconciliation cut to same-day via tamper-proof HTTPS extraction. ";
}

export function buildPeerBody({
  firstName,
  painHook,
  sharedExperience,
  schemaShortName,
  teamType,
  industry,
}: PeerCopyParams): string {
  const cta = buildDynamicCta(schemaShortName, industry);

  return applyJargonFilter(`Hi ${firstName},

${painHook}. ${sharedExperience}

${cta}

Worth a look if it saves your ${teamType} some cycles. Let me know what you think.`);
}

export function buildOutreachFromFunnel(
  lead: Pick<Lead, "contactName" | "diagnostic" | "sourceContent" | "industry" | "portalSchema">,
  portalSchema?: PortalSchemaMatch
): { subject: string; body: string } {
  const schema = portalSchema ?? lead.portalSchema;
  const routing = resolvePortalRoutingContext(lead.industry, schema.name);
  const firstName = lead.contactName.split(" ")[0];
  return getPeerCopyForLead(lead, { ...schema, name: routing.schema.name }, firstName);
}

function getPeerCopyForLead(
  lead: Pick<Lead, "contactName" | "diagnostic" | "industry">,
  portalSchema: PortalSchemaMatch,
  firstName: string
): { subject: string; body: string } {
  const configs: Record<
    string,
    {
      subject: { topic: string; style?: "question" | "idea" | "re" };
      body: Omit<PeerCopyParams, "firstName" | "portalUrl" | "industry">;
    }
  > = {
    "acra-corporate-registry": {
      subject: { topic: "ACRA API lag" },
      body: {
        painHook: "That 3-week counterparty check loop is brutal",
        sharedExperience:
          "We hit the same brick wall on corporate registry lag until we switched to zero-API data verification via tamper-proof HTTPS extraction — no vendor contracts.",
        schemaShortName: "ACRA",
        teamType: "ops team",
      },
    },
    "ofac-sanctions-screening": {
      subject: { topic: "OFAC pulls without the oracle middleman", style: "idea" },
      body: {
        painHook: "48h oracle latency on every collateral onboarding adds up fast",
        sharedExperience:
          "We hit the same wall — sanctions checks stuck behind a centralized oracle until we started pulling Treasury data via tamper-proof HTTPS extraction.",
        schemaShortName: "OFAC sanctions screening",
        teamType: "compliance team",
      },
    },
    "maritime-vessel-registry": {
      subject: { topic: "four vessel registry vendors, one verified pull", style: "re" },
      body: {
        painHook: "Four vendors, conflicting ownership results, compliance costs climbing",
        sharedExperience:
          "We ran into the identical mess until we replaced vendor APIs with tamper-proof HTTPS extraction from official registries.",
        schemaShortName: "maritime vessel & port registry",
        teamType: "ops team",
      },
    },
    "weather-flood-monitoring": {
      subject: { topic: "parametric triggers regulators can audit", style: "idea" },
      body: {
        painHook: "Fragile weather-data pipelines fall apart under regulatory scrutiny",
        sharedExperience:
          "InsurTech teams kept failing audits until we eliminated manual screenshots and pulled official feeds via tamper-proof HTTPS extraction.",
        schemaShortName: "weather & flood monitoring",
        teamType: "risk team",
      },
    },
    "coinbase-balance-verification": {
      subject: { topic: "credit scoring without exchange APIs" },
      body: {
        painHook: "Undercollateralized lending dies when exchange APIs rate-limit you and users refuse Plaid",
        sharedExperience:
          "We hit the same dead end until we moved to zero-API balance verification — eliminating manual screenshots and preventing fraud/forgery in underwriting.",
        schemaShortName: "Coinbase balance verification",
        teamType: "credit risk team",
      },
    },
  };

  const config = configs[portalSchema.id] ?? {
    subject: { topic: portalSchema.name.toLowerCase(), style: "idea" as const },
    body: {
      painHook: lead.diagnostic.bottleneck.split(".")[0],
      sharedExperience:
        "We hit a similar wall until we switched to tamper-proof HTTPS extraction — reducing compliance operational lag with zero-API data verification.",
      schemaShortName: portalSchema.name,
      teamType: "team",
    },
  };

  return {
    subject: buildPeerSubject(config.subject.topic, config.subject.style ?? "question"),
    body: buildPeerBody({ firstName, industry: lead.industry, ...config.body }),
  };
}

export function rewriteOutreachMessage(lead: Lead, mode: RewriteMode): { subject: string; body: string } {
  const firstName = lead.contactName.split(" ")[0];
  const schema = lead.portalSchema;
  const base = getPeerCopyForLead(lead, schema, firstName);
  const hulin = buildHulinBridge(lead.industry);
  const schemaName = getSchemaShortName(schema.id);

  switch (mode) {
    case "technical":
      return applyJargonFilterToMessage({
        subject: base.subject,
        body: `Hi ${firstName},

${getPainHook(schema.id)} — same story on our side. ${getTechnicalShared(schema.id)}${hulin}

We open-sourced the ${schemaName} schema on our portal with the full tamper-proof HTTPS extraction config visible: ${PORTAL_PROJECTS_URL}

Worth a look if your eng team wants to inspect the flow. Let me know what you think.`,
      });

    case "business":
      return applyJargonFilterToMessage({
        subject: buildPeerSubject(getBusinessTopic(schema.id), "idea"),
        body: `Hi ${firstName},

Teams in ${lead.industry} lose weeks on ${getPainHook(schema.id)} — and still can't prevent fraud/forgery in audit trails.

We fixed it with zero-API data verification, reducing compliance operational lag. The ${schemaName} config is live here: ${PORTAL_PROJECTS_URL}${hulin ? `\n\n${hulin.trim()}` : ""}

Curious if shaving weeks off onboarding is worth 10 minutes on the portal. Let me know.`,
      });

    case "shorter":
      return applyJargonFilterToMessage({
        subject: buildPeerSubject(getShortTopic(schema.id), "re"),
        body: `Hi ${firstName},

${getPainHook(schema.id)} — we hit the same wall. Now: tamper-proof HTTPS extraction, zero official APIs.

${schemaName} schema: ${PORTAL_PROJECTS_URL}

Worth a look?`,
      });
  }
}

function applyJargonFilterToMessage(msg: { subject: string; body: string }) {
  return {
    subject: applyJargonFilter(msg.subject),
    body: applyJargonFilter(msg.body),
  };
}

function getPainHook(schemaId: string): string {
  const hooks: Record<string, string> = {
    "acra-corporate-registry": "the 3-week counterparty check mess",
    "ofac-sanctions-screening": "the 48h oracle delay on collateral onboarding",
    "maritime-vessel-registry": "four conflicting vessel registry vendors",
    "weather-flood-monitoring": "parametric triggers that regulators can't audit",
    "coinbase-balance-verification": "credit scoring blocked by exchange API limits",
  };
  return hooks[schemaId] ?? "data verification lag";
}

function getTechnicalShared(schemaId: string): string {
  const shared: Record<string, string> = {
    "acra-corporate-registry":
      "corporate registry data stuck behind vendor APIs with no way to prove the feed wasn't altered.",
    "ofac-sanctions-screening":
      "OFAC screening routed through an oracle with no tie to the Treasury publication at fetch time.",
    "maritime-vessel-registry":
      "vessel ownership reconciled across four APIs with no single integrity proof layer.",
    "weather-flood-monitoring":
      "weather trigger data aggregated through middleware with no proof it matched the government feed.",
    "coinbase-balance-verification":
      "balance proofs dependent on rate-limited exchange APIs or Plaid connections users refuse.",
  };
  return shared[schemaId] ?? "data stuck behind APIs with no integrity proof.";
}

function getSchemaShortName(schemaId: string): string {
  const names: Record<string, string> = {
    "acra-corporate-registry": "ACRA",
    "ofac-sanctions-screening": "OFAC sanctions screening",
    "maritime-vessel-registry": "maritime vessel & port registry",
    "weather-flood-monitoring": "weather & flood monitoring",
    "coinbase-balance-verification": "Coinbase balance verification",
  };
  return names[schemaId] ?? "verification";
}

function getBusinessTopic(schemaId: string): string {
  const topics: Record<string, string> = {
    "acra-corporate-registry": "cutting ACRA onboarding lag",
    "ofac-sanctions-screening": "same-day OFAC checks without oracles",
    "maritime-vessel-registry": "one verified pull vs four vendors",
    "weather-flood-monitoring": "regulator-ready parametric triggers",
    "coinbase-balance-verification": "credit scoring without exchange API keys",
  };
  return topics[schemaId] ?? "faster data verification";
}

function getShortTopic(schemaId: string): string {
  const topics: Record<string, string> = {
    "acra-corporate-registry": "ACRA lag",
    "ofac-sanctions-screening": "OFAC oracle delay",
    "maritime-vessel-registry": "vessel registry vendors",
    "weather-flood-monitoring": "trigger auditability",
    "coinbase-balance-verification": "exchange API limits",
  };
  return topics[schemaId] ?? "data verification";
}
