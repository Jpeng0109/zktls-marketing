import { NextResponse } from "next/server";
import { generateOutreach } from "@/services/analyzer/llm";
import type { RewriteMode } from "@/services/analyzer";
import type { Lead } from "@/types/lead";

export interface RewriteOutreachRequest {
  lead: Lead;
  iceBreaker?: string;
  mode: RewriteMode;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RewriteOutreachRequest;

    if (!body.lead?.id || !body.mode) {
      return NextResponse.json({ error: "Invalid rewrite payload" }, { status: 400 });
    }

    const result = await generateOutreach({
      lead: body.lead,
      iceBreaker: body.iceBreaker,
      mode: body.mode,
    });

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Rewrite failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
