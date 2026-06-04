export type CopywritingStyle = "Default" | "Technical" | "Financial Cost" | "Shorter";
export type FeedbackAction = "copied" | "emailed" | "none";

export interface FeedbackEntry {
  id: string;
  leadId: string;
  industry: string;
  copywritingStyle: CopywritingStyle;
  actionTaken: FeedbackAction;
  replied: boolean;
  subject: string;
  createdAt: string;
  updatedAt: string;
}

export interface StylePerformance {
  style: CopywritingStyle;
  total: number;
  actions: number;
  actionRate: number;
  replies: number;
  replyRate: number;
}

export interface FeedbackAnalytics {
  totalEntries: number;
  overallActionRate: number;
  overallReplyRate: number;
  stylePerformance: StylePerformance[];
  topPerformingStyle: CopywritingStyle | null;
  recommendation: string;
}

export function mapModeToCopyStyle(mode?: string): CopywritingStyle {
  switch (mode) {
    case "technical":
      return "Technical";
    case "business":
      return "Financial Cost";
    case "shorter":
      return "Shorter";
    default:
      return "Default";
  }
}
