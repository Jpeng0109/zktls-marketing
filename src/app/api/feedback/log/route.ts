import { NextResponse } from "next/server";
import { appendFeedbackEntry, updateFeedbackReply } from "@/services/feedback/store";
import type { CopywritingStyle, FeedbackAction } from "@/services/feedback/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      leadId: string;
      industry: string;
      copywritingStyle: CopywritingStyle;
      actionTaken: FeedbackAction;
      subject: string;
      replied?: boolean;
    };

    if (!body.leadId || !body.industry) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const entry = await appendFeedbackEntry({
      leadId: body.leadId,
      industry: body.industry,
      copywritingStyle: body.copywritingStyle ?? "Default",
      actionTaken: body.actionTaken ?? "none",
      replied: body.replied ?? false,
      subject: body.subject ?? "",
    });

    return NextResponse.json(entry);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to log feedback";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as { leadId: string; replied: boolean };

    if (!body.leadId || typeof body.replied !== "boolean") {
      return NextResponse.json({ error: "Missing leadId or replied" }, { status: 400 });
    }

    const entry = await updateFeedbackReply(body.leadId, body.replied);
    if (!entry) {
      return NextResponse.json({ error: "No feedback entry found for lead" }, { status: 404 });
    }

    return NextResponse.json(entry);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update feedback";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
