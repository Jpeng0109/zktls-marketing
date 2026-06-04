/**
 * Reverse Jargon Filter — strips crypto/Web3 terms and enforces B2B white-label tone.
 */

export const BANNED_JARGON = [
  "zero-knowledge",
  "zero knowledge",
  "zk-snarks",
  "zk-snark",
  "zk snarks",
  "cryptographic primitives",
  "cryptographic primitive",
  "decentralized",
  "decentralised",
  "web3",
  "web 3",
  "blockchain",
  "zkproof",
  "zk proof",
  "mpc",
  "merkle",
  "on-chain",
  "on chain",
] as const;

export const JARGON_REPLACEMENTS: Record<string, string> = {
  "zero-knowledge": "tamper-proof HTTPS extraction",
  "zero knowledge": "tamper-proof HTTPS extraction",
  "zk-snarks": "zero-API data verification",
  "zk-snark": "zero-API data verification",
  "zk snarks": "zero-API data verification",
  "cryptographic primitives": "tamper-proof data extraction",
  "cryptographic primitive": "tamper-proof data extraction",
  decentralized: "direct-source",
  decentralised: "direct-source",
  web3: "infrastructure",
  "web 3": "infrastructure",
  blockchain: "verification pipeline",
  "zk proof": "integrity proof",
  zkproof: "integrity proof",
  "on-chain": "in-system",
  "on chain": "in-system",
};

export const JARGON_FILTER_PROMPT = `
REVERSE JARGON FILTER (strict — violations fail QA):
BANNED words/phrases (never output): Zero-Knowledge, zk-SNARKs, Cryptographic primitives, Decentralized, Web3, Blockchain, MPC, on-chain.

REQUIRED replacements when describing our tech:
- "Tamper-proof HTTPS extraction"
- "Zero-API data verification"
- "Eliminating manual screenshots"
- "Preventing fraud/forgery"
- "Reducing compliance operational lag"

Write like a B2B compliance/finance operator — not a crypto protocol pitch.
`.trim();

export function applyJargonFilter(text: string): string {
  let result = text;

  for (const [banned, replacement] of Object.entries(JARGON_REPLACEMENTS)) {
    const regex = new RegExp(banned.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    result = result.replace(regex, replacement);
  }

  return result;
}
