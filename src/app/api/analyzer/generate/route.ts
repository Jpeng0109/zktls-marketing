import { NextResponse } from "next/server";
import { generateOutreach } from "@/services/analyzer/llm";
import type { RewriteMode } from "@/services/analyzer";
import type { Lead } from "@/types/lead";

export interface GenerateOutreachRequest {
  lead: Lead;
  iceBreaker?: string;
  mode?: RewriteMode | "generate";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GenerateOutreachRequest;

    if (!body.lead?.id || !body.lead.contactName) {
      return NextResponse.json({ error: "Invalid lead payload" }, { status: 400 });
    }

    const result = await generateOutreach({
      lead: body.lead,
      iceBreaker: body.iceBreaker,
      mode: body.mode ?? "generate",
    });

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
