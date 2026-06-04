import { PORTAL_PROJECTS_URL } from "@/lib/portal";

/** Phrases in reference-case copy that should link to the projects portal */
const PORTAL_LINK_PATTERNS: { pattern: RegExp; label?: string }[] = [
  {
    pattern: /HULIN vessel verification at Rotterdam/gi,
  },
  {
    pattern: /HULIN case at Rotterdam Port/gi,
  },
  {
    pattern: /HULIN case at Rotterdam/gi,
  },
  {
    pattern: /HULIN at Rotterdam/gi,
  },
  {
    pattern: /our HULIN case at Rotterdam/gi,
  },
];

export function splitReferenceCaseWithLinks(text: string): Array<{ type: "text" | "link"; value: string }> {
  const segments: Array<{ type: "text" | "link"; value: string }> = [];
  let remaining = text;

  while (remaining.length > 0) {
    let earliestMatch: { index: number; length: number; value: string } | null = null;

    for (const { pattern } of PORTAL_LINK_PATTERNS) {
      pattern.lastIndex = 0;
      const match = pattern.exec(remaining);
      if (match && (earliestMatch === null || match.index < earliestMatch.index)) {
        earliestMatch = { index: match.index, length: match[0].length, value: match[0] };
      }
    }

    if (!earliestMatch) {
      segments.push({ type: "text", value: remaining });
      break;
    }

    if (earliestMatch.index > 0) {
      segments.push({ type: "text", value: remaining.slice(0, earliestMatch.index) });
    }

    segments.push({ type: "link", value: earliestMatch.value });
    remaining = remaining.slice(earliestMatch.index + earliestMatch.length);
  }

  return segments;
}

export { PORTAL_PROJECTS_URL };
