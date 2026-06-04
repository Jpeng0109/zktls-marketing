import { PORTAL_PROJECTS_URL } from "@/lib/portal";
import { Lead } from "@/types/lead";

export const mockLeads: Lead[] = [
  {
    id: "lead-001",
    companyName: "Meridian Trade Finance",
    contactName: "Sarah Chen",
    contactTitle: "Head of Compliance",
    industry: "Supply Chain Finance",
    source: "twitter",
    intentScore: "high",
    discoveredAt: "2026-06-02T08:14:00Z",
    sourceContent: {
      platform: "twitter",
      author: "Sarah Chen",
      handle: "@schen_mtf",
      postedAt: "2026-06-01T14:22:00Z",
      text: "Spent 3 weeks chasing ACRA registry confirmations for a Singapore counterparty. Our ops team still can't prove the data wasn't altered between vendor API and our audit trail. There has to be a better way for trade finance KYC.",
      url: "https://x.com/schen_mtf/status/example",
    },
    companyProfile: {
      description:
        "Cross-border trade finance platform specializing in SME invoice factoring across ASEAN corridors.",
      size: "120–250 employees",
      location: "Singapore",
      website: "meridiantradefinance.com",
    },
    diagnostic: {
      bottleneck:
        "Manual verification of Singapore ACRA corporate registry data via third-party APIs creates a 2–3 week onboarding bottleneck. Data integrity between vendor feeds and internal audit logs cannot be cryptographically proven — a red flag for their banking partners.",
      solution:
        "zkFetch pulls ACRA registry records directly from the official source with tamper-proof verification baked in. No API contracts, no vendor lock-in, and auditors get a verifiable proof that the data matches what the government published — at the moment it was fetched.",
      useCaseExample:
        "Similar to our HULIN vessel verification at Rotterdam: we fetched maritime registry data directly from port authority sources, eliminating the 'trust the middleman API' problem that delayed their compliance sign-off by 6 weeks.",
    },
    portalSchema: {
      id: "acra-corporate-registry",
      name: "Singapore ACRA Corporate Registry",
      category: "Compliance & KYC",
      description:
        "Verify Singapore company registration data directly from ACRA — no third-party API vendor required.",
      portalUrl: PORTAL_PROJECTS_URL,
      matchRationale:
        "Sarah's ACRA confirmation bottleneck maps directly to our live corporate registry schema — same data source, same compliance use case.",
    },
    outreachMessage: {
      subject: "Quick question re: ACRA API lag",
      body: `Hi Sarah,

That 3-week counterparty check loop is brutal. We hit the same brick wall on corporate registry lag until we started pulling untampered streams straight from TLS — zero official APIs.

We open-sourced the ACRA config on our project portal — test it with live data: https://zkpass-new-portal.vercel.app/projects

Worth a look if it saves your ops team some cycles. Let me know what you think.`,
    },
  },
  {
    id: "lead-002",
    companyName: "Atlas RWA Capital",
    contactName: "Marcus Webb",
    contactTitle: "CTO",
    industry: "Real World Assets (RWA)",
    source: "linkedin",
    intentScore: "high",
    discoveredAt: "2026-06-02T06:45:00Z",
    sourceContent: {
      platform: "linkedin",
      author: "Marcus Webb",
      handle: "marcus-webb-rwa",
      postedAt: "2026-05-31T09:10:00Z",
      text: "Building on-chain attestation for off-chain collateral is the bottleneck nobody talks about. We need provable OFAC/sanctions checks on treasury data without routing everything through a centralized oracle. Current stack adds 48h latency per asset onboarding.",
      url: "https://linkedin.com/posts/marcus-webb-rwa/example",
    },
    companyProfile: {
      description:
        "Tokenization platform for commercial real estate and private credit, targeting institutional allocators.",
      size: "45–80 employees",
      location: "New York, NY",
      website: "atlasrwacapital.io",
    },
    diagnostic: {
      bottleneck:
        "RWA collateral onboarding requires OFAC/sanctions screening against US Treasury data, but routing through centralized oracles adds 48-hour latency and introduces a single point of failure. Regulators and LPs increasingly demand proof that screening data matches the official source.",
      solution:
        "zkFetch retrieves OFAC SDN list data directly from treasury.gov with cryptographic proof of freshness and integrity. Collateral attestation pipelines can verify sanctions status in minutes instead of days — without trusting an intermediary oracle operator.",
      useCaseExample:
        "For tokenized asset platforms, each collateral bundle carries a verifiable 'fetched-at' proof tied to the official Treasury publication, satisfying both compliance and LP due diligence in a single step.",
    },
    portalSchema: {
      id: "ofac-sanctions-screening",
      name: "US Treasury OFAC Sanctions Screening",
      category: "Compliance & RWA",
      description:
        "Pull OFAC SDN list data from treasury.gov with verifiable freshness and integrity proofs.",
      portalUrl: PORTAL_PROJECTS_URL,
      matchRationale:
        "Marcus needs provable OFAC checks without oracle latency — our sanctions screening schema fetches directly from treasury.gov with integrity proof attached.",
    },
    outreachMessage: {
      subject: "Idea: OFAC pulls without the 48h oracle middleman",
      body: `Hi Marcus,

48h oracle latency on every collateral onboarding adds up fast. We hit the same wall — sanctions checks stuck behind a centralized oracle until we started pulling Treasury data straight from TLS.

We open-sourced the OFAC sanctions screening config on our project portal — test it with live data: https://zkpass-new-portal.vercel.app/projects

Worth a look if it saves your compliance team some cycles. Let me know what you think.`,
    },
  },
  {
    id: "lead-003",
    companyName: "NovaLogistics GmbH",
    contactName: "Elena Krause",
    contactTitle: "VP Operations",
    industry: "Freight & Logistics",
    source: "twitter",
    intentScore: "medium",
    discoveredAt: "2026-06-01T19:30:00Z",
    sourceContent: {
      platform: "twitter",
      author: "Elena Krause",
      handle: "@ekrause_nova",
      postedAt: "2026-05-30T11:45:00Z",
      text: "Port of Hamburg wants vessel ownership docs verified against Lloyd's and national registries. We're stitching together 4 different data vendors and still getting conflicting results. Compliance costs up 40% YoY.",
      url: "https://x.com/ekrause_nova/status/example",
    },
    companyProfile: {
      description:
        "European freight forwarder with deep North Sea and Baltic corridor coverage, serving automotive OEM supply chains.",
      size: "300–500 employees",
      location: "Hamburg, Germany",
      website: "novalogistics.de",
    },
    diagnostic: {
      bottleneck:
        "Multi-registry vessel verification (Lloyd's, national maritime authorities, port records) requires stitching 4+ vendor APIs with conflicting data formats. No unified proof layer means compliance teams manually reconcile discrepancies — driving 40% YoY cost increases.",
      solution:
        "zkFetch enables direct, verifiable fetches from maritime registries and port authority databases. A single verified data pull replaces the 4-vendor reconciliation loop, with cryptographic proof that each record matches the official source.",
      useCaseExample:
        "Our HULIN case at Rotterdam Port: direct registry fetch replaced a 4-vendor reconciliation process, cutting vessel verification from 6 weeks to same-day and eliminating the conflicting-data disputes that blocked cargo release.",
    },
    portalSchema: {
      id: "maritime-vessel-registry",
      name: "Maritime Vessel & Port Registry",
      category: "Logistics & Supply Chain",
      description:
        "Verify vessel ownership and port authority records directly from official maritime registries.",
      portalUrl: PORTAL_PROJECTS_URL,
      matchRationale:
        "Elena's 4-vendor reconciliation problem is the same pattern we solved for HULIN at Rotterdam — our maritime schema pulls from official registries in one verified step.",
    },
    outreachMessage: {
      subject: "re: four vessel registry vendors, one verified pull",
      body: `Hi Elena,

Four vendors, conflicting ownership results, compliance costs climbing — we ran into the same mess at Rotterdam (HULIN case) until we pulled straight from official registries via TLS.

We open-sourced the maritime vessel & port registry config on our project portal — test it with live data: https://zkpass-new-portal.vercel.app/projects

Worth a look if it saves your ops team some cycles. Let me know what you think.`,
    },
  },
  {
    id: "lead-004",
    companyName: "GreenBridge Insurance",
    contactName: "David Okonkwo",
    contactTitle: "Director of Risk",
    industry: "InsurTech",
    source: "linkedin",
    intentScore: "low",
    discoveredAt: "2026-06-01T12:00:00Z",
    sourceContent: {
      platform: "linkedin",
      author: "David Okonkwo",
      handle: "david-okonkwo-insurtech",
      postedAt: "2026-05-29T16:20:00Z",
      text: "Exploring ways to automate parametric insurance triggers using public weather and flood data. Current data aggregation pipeline is fragile and hard to audit for regulatory submissions.",
      url: "https://linkedin.com/posts/david-okonkwo-insurtech/example",
    },
    companyProfile: {
      description:
        "Parametric insurance startup focused on climate risk products for agricultural and coastal property markets.",
      size: "20–40 employees",
      location: "London, UK",
      website: "greenbridge.insure",
    },
    diagnostic: {
      bottleneck:
        "Parametric trigger verification relies on aggregated weather/flood data from multiple public sources, but the aggregation pipeline lacks auditability. Regulators require proof that trigger data matches official meteorological publications at the time of the event.",
      solution:
        "zkFetch can pull official weather station and flood monitoring data directly from government sources (e.g., Met Office, Environment Agency) with verifiable timestamps and integrity proofs — making parametric triggers auditable without a fragile aggregation layer.",
      useCaseExample:
        "For parametric products, each trigger event can carry a verifiable proof tied to the official data source, replacing the 'trust our aggregation pipeline' argument with 'here's proof from the government feed itself.'",
    },
    portalSchema: {
      id: "weather-flood-monitoring",
      name: "Government Weather & Flood Data",
      category: "InsurTech",
      description:
        "Pull official meteorological and flood monitoring data with audit-ready integrity proofs.",
      portalUrl: PORTAL_PROJECTS_URL,
      matchRationale:
        "David's fragile aggregation pipeline for parametric triggers maps to our weather/flood schema — direct government source fetch with regulator-ready proof.",
    },
    outreachMessage: {
      subject: "Idea: parametric triggers regulators can audit",
      body: `Hi David,

Fragile weather-data aggregation pipelines fall apart the moment regulators ask for proof. We kept seeing InsurTech teams stuck on this until we started pulling official meteorological feeds straight from TLS.

We open-sourced the weather & flood monitoring config on our project portal — test it with live data: https://zkpass-new-portal.vercel.app/projects

Worth a look if it saves your risk team some cycles. Let me know what you think.`,
    },
  },
  {
    id: "lead-005",
    companyName: "LendFlow Protocol",
    contactName: "Alex Rivera",
    contactTitle: "Head of Credit Risk",
    industry: "DeFi Lending",
    source: "twitter",
    intentScore: "high",
    discoveredAt: "2026-06-02T10:00:00Z",
    sourceContent: {
      platform: "twitter",
      author: "Alex Rivera",
      handle: "@arivera_lendflow",
      postedAt: "2026-06-01T08:30:00Z",
      text: "Undercollateralized lending is impossible without real credit scoring. We're stuck — exchange APIs for balance verification are rate-limited, expensive, and users won't connect bank accounts via Plaid. Need a way to prove financial standing without API integrations.",
      url: "https://x.com/arivera_lendflow/status/example",
    },
    companyProfile: {
      description:
        "DeFi lending protocol exploring undercollateralized loans for verified retail and SME borrowers.",
      size: "15–30 employees",
      location: "San Francisco, CA",
      website: "lendflow.xyz",
    },
    diagnostic: {
      bottleneck:
        "Undercollateralized DeFi lending requires proof of off-chain financial standing, but exchange APIs for balance verification are rate-limited and expensive. Users resist bank account connections via Plaid, creating a dead end for credit scoring pipelines.",
      solution:
        "zkFetch verifies Coinbase balances and bank statement data directly from source platforms via zkTLS — no exchange API keys, no Plaid integration. Borrowers prove financial standing with a single verified fetch that credit models can trust.",
      useCaseExample:
        "DeFi lending apps use our Coinbase Balance Verification and Bank Statement Verification schemas to underwrite loans without building custom API integrations for every data source.",
    },
    portalSchema: {
      id: "coinbase-balance-verification",
      name: "Coinbase Balance Verification",
      category: "DeFi & Lending",
      description:
        "Prove crypto account balances for credit scoring and underwriting — no exchange API integration.",
      portalUrl: PORTAL_PROJECTS_URL,
      matchRationale:
        "Alex's credit scoring bottleneck is exactly our DeFi lending sweet spot — Coinbase balance proof without exchange APIs, plus bank statement verification for off-chain assets.",
    },
    outreachMessage: {
      subject: "Quick question re: credit scoring without exchange APIs",
      body: `Hi Alex,

Undercollateralized lending dies when exchange APIs rate-limit you and users refuse Plaid. We hit the same dead end with DeFi teams until we started verifying Coinbase balances straight from TLS — no API keys.

We open-sourced the Coinbase balance verification config on our project portal — test it with live data: https://zkpass-new-portal.vercel.app/projects

Worth a look if it saves your credit risk team some cycles. Let me know what you think.`,
    },
  },
];

export function getLeadById(id: string): Lead | undefined {
  return mockLeads.find((lead) => lead.id === id);
}
