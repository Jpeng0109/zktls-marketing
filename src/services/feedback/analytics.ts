import type { CopywritingStyle, FeedbackAnalytics, FeedbackEntry, StylePerformance } from "./types";

function rate(numerator: number, denominator: number): number {
  if (denominator === 0) return 0;
  return Math.round((numerator / denominator) * 1000) / 10;
}

function computeStyleStats(entries: FeedbackEntry[], style: CopywritingStyle): StylePerformance {
  const filtered = entries.filter((e) => e.copywritingStyle === style);
  const actions = filtered.filter((e) => e.actionTaken !== "none").length;
  const replies = filtered.filter((e) => e.replied).length;

  return {
    style,
    total: filtered.length,
    actions,
    actionRate: rate(actions, filtered.length),
    replies,
    replyRate: rate(replies, filtered.length),
  };
}

const ALL_STYLES: CopywritingStyle[] = [
  "Default",
  "Technical",
  "Financial Cost",
  "Shorter",
];

export function analyzeFeedbackPerformance(entries: FeedbackEntry[]): FeedbackAnalytics {
  const stylePerformance = ALL_STYLES.map((style) => computeStyleStats(entries, style)).filter(
    (s) => s.total > 0
  );

  const totalActions = entries.filter((e) => e.actionTaken !== "none").length;
  const totalReplies = entries.filter((e) => e.replied).length;

  const ranked = [...stylePerformance].sort((a, b) => {
    const scoreA = a.actionRate * 0.6 + a.replyRate * 0.4;
    const scoreB = b.actionRate * 0.6 + b.replyRate * 0.4;
    return scoreB - scoreA;
  });

  const topPerformingStyle = ranked[0]?.style ?? null;

  let recommendation = "Log more outreach actions to unlock style recommendations.";
  if (topPerformingStyle && ranked[0].total >= 2) {
    recommendation = `"${topPerformingStyle}" style shows the highest approval/action rate (${ranked[0].actionRate}% actions, ${ranked[0].replyRate}% replies). Prioritize this tone in prompt templates.`;
  }

  return {
    totalEntries: entries.length,
    overallActionRate: rate(totalActions, entries.length),
    overallReplyRate: rate(totalReplies, entries.length),
    stylePerformance,
    topPerformingStyle,
    recommendation,
  };
}

/** Helper for agents to pick the best-performing copy style */
export function getRecommendedCopyStyle(entries: FeedbackEntry[]): CopywritingStyle {
  const analytics = analyzeFeedbackPerformance(entries);
  return analytics.topPerformingStyle ?? "Default";
}
