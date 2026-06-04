import { NextResponse } from "next/server";
import { analyzeFeedbackPerformance, getRecommendedCopyStyle } from "@/services/feedback/analytics";
import { readFeedbackLog } from "@/services/feedback/store";

export async function GET() {
  try {
    const entries = await readFeedbackLog();
    const analytics = analyzeFeedbackPerformance(entries);
    const recommendedStyle = getRecommendedCopyStyle(entries);

    return NextResponse.json({ analytics, recommendedStyle, entries });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Analytics failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
