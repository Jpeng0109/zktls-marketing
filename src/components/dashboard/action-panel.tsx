"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Check,
  ClipboardCopy,
  ExternalLink,
  Loader2,
  Mail,
  MessageSquareReply,
  PenLine,
  RefreshCw,
  Send,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import type { RewriteMode } from "@/services/analyzer";
import {
  mapModeToCopyStyle,
  type CopywritingStyle,
  type FeedbackAction,
} from "@/services/feedback/types";
import type { Lead } from "@/types/lead";

interface ActionPanelProps {
  lead: Lead;
}

interface OutreachMessage {
  subject: string;
  body: string;
  source?: "llm" | "local";
  matchedSchemaId?: string;
}

const TONE_RULES = [
  { step: 1, label: "Ice-breaker", description: "Your human opener — blended into paragraph 1" },
  { step: 2, label: "Jargon filter", description: "B2B tone only — no Web3/crypto words" },
  { step: 3, label: "Portal schema", description: "Industry-matched live schema + URL" },
  { step: 4, label: "Soft close", description: "Portal CTA · no meeting ask" },
] as const;

async function callGenerateApi(
  lead: Lead,
  iceBreaker: string,
  mode: RewriteMode | "generate" = "generate"
): Promise<OutreachMessage> {
  const endpoint = mode === "generate" ? "/api/analyzer/generate" : "/api/analyzer/rewrite";
  const payload =
    mode === "generate"
      ? { lead, iceBreaker: iceBreaker.trim() || undefined, mode: "generate" }
      : { lead, iceBreaker: iceBreaker.trim() || undefined, mode };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const err = (await response.json()) as { error?: string };
    throw new Error(err.error ?? "Copy generation failed");
  }

  return response.json() as Promise<OutreachMessage>;
}

async function logFeedback(params: {
  leadId: string;
  industry: string;
  copywritingStyle: CopywritingStyle;
  actionTaken: FeedbackAction;
  subject: string;
  replied?: boolean;
}) {
  await fetch("/api/feedback/log", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
}

async function toggleReplied(leadId: string, replied: boolean) {
  await fetch("/api/feedback/log", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ leadId, replied }),
  });
}

export function ActionPanel({ lead }: ActionPanelProps) {
  const [message, setMessage] = useState<OutreachMessage>(lead.outreachMessage);
  const [iceBreaker, setIceBreaker] = useState("");
  const [copied, setCopied] = useState(false);
  const [replied, setReplied] = useState(false);
  const [draftStatus, setDraftStatus] = useState<"idle" | "loading" | "success">("idle");
  const [genStatus, setGenStatus] = useState<"idle" | "loading">("idle");
  const [rewriteStatus, setRewriteStatus] = useState<RewriteMode | null>(null);
  const [genSource, setGenSource] = useState<string | null>(null);
  const [activeStyle, setActiveStyle] = useState<CopywritingStyle>("Default");

  useEffect(() => {
    setMessage(lead.outreachMessage);
    setIceBreaker("");
    setReplied(false);
    setGenSource(null);
    setActiveStyle("Default");
  }, [lead.id, lead.outreachMessage]);

  const handleCopy = async () => {
    const fullText = `Subject: ${message.subject}\n\n${message.body}`;
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    await logFeedback({
      leadId: lead.id,
      industry: lead.industry,
      copywritingStyle: activeStyle,
      actionTaken: "copied",
      subject: message.subject,
      replied,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCreateDraft = async () => {
    setDraftStatus("loading");
    await logFeedback({
      leadId: lead.id,
      industry: lead.industry,
      copywritingStyle: activeStyle,
      actionTaken: "emailed",
      subject: message.subject,
      replied,
    });
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setDraftStatus("success");
    setTimeout(() => setDraftStatus("idle"), 3000);
  };

  const handleRepliedToggle = async () => {
    const next = !replied;
    setReplied(next);
    await toggleReplied(lead.id, next);
  };

  const runGeneration = useCallback(
    async (mode: RewriteMode | "generate" = "generate") => {
      if (mode === "generate") setGenStatus("loading");
      else setRewriteStatus(mode);

      try {
        const result = await callGenerateApi(lead, iceBreaker, mode);
        setMessage({
          subject: result.subject,
          body: result.body,
          source: result.source,
          matchedSchemaId: result.matchedSchemaId,
        });
        setGenSource(result.source ?? "local");
        setActiveStyle(mapModeToCopyStyle(mode === "generate" ? undefined : mode));
      } catch (error) {
        console.error(error);
      } finally {
        setGenStatus("idle");
        setRewriteStatus(null);
      }
    },
    [lead, iceBreaker]
  );

  return (
    <aside className="flex w-[420px] shrink-0 flex-col border-l bg-card">
      <div className="border-b px-5 py-4">
        <h2 className="text-sm font-semibold">Action & Copywriting</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Human-in-the-loop · jargon-filtered · portal-mapped
        </p>
      </div>

      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-5">
          <div className="mb-4 rounded-lg border bg-muted/20 p-3">
            <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
              Conversion Playbook
            </p>
            <div className="space-y-2">
              {TONE_RULES.map(({ step, label, description }) => (
                <div key={step} className="flex items-start gap-2">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                    {step}
                  </span>
                  <div>
                    <p className="text-xs font-medium">{label}</p>
                    <p className="text-[10px] text-muted-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Human Personalization / Ice-Breaker */}
          <div className="mb-4 space-y-2">
            <label htmlFor="ice-breaker" className="text-sm font-medium">
              [ Human Personalization / Ice-Breaker ]
            </label>
            <Textarea
              id="ice-breaker"
              placeholder='e.g. Congrats on your promotion to Head of Compliance, Sarah!'
              value={iceBreaker}
              onChange={(e) => setIceBreaker(e.target.value)}
              className="min-h-[88px] text-sm"
            />
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] text-muted-foreground">
                Blended into paragraph 1 after &ldquo;Hi {lead.contactName.split(" ")[0]},&rdquo;
              </p>
              <Button
                size="sm"
                variant="secondary"
                disabled={genStatus === "loading" || !iceBreaker.trim()}
                onClick={() => runGeneration("generate")}
              >
                {genStatus === "loading" ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <Sparkles />
                )}
                Apply
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <PenLine className="size-4 text-muted-foreground" />
                  Copy Preview
                </CardTitle>
                <div className="flex flex-wrap items-center justify-end gap-1.5">
                  <Badge variant="outline" className="text-[10px] font-normal">
                    {activeStyle}
                  </Badge>
                  {genSource && (
                    <Badge variant="secondary" className="text-[10px] font-normal">
                      {genSource === "llm" ? "LLM" : "Local"}
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  Matched Schema (Industry-Routed)
                </p>
                <div className="flex items-center justify-between rounded-md border bg-primary/5 px-3 py-2">
                  <span className="text-sm font-medium">{lead.portalSchema.name}</span>
                  <a
                    href={lead.portalSchema.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80"
                  >
                    <ExternalLink className="size-3.5" />
                  </a>
                </div>
              </div>

              <div>
                <p className="mb-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  Subject
                </p>
                <p className="rounded-md border bg-muted/30 px-3 py-2 text-sm font-medium">
                  {message.subject}
                </p>
              </div>

              <div>
                <p className="mb-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  Message Body
                </p>
                <div className="rounded-md border bg-muted/30 px-3 py-3">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                    {message.body}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-4 flex items-center justify-between rounded-lg border border-dashed p-3">
            <div>
              <p className="text-xs font-medium">Prospect Replied?</p>
              <p className="text-[10px] text-muted-foreground">Mock toggle for feedback loop</p>
            </div>
            <Button
              size="sm"
              variant={replied ? "default" : "outline"}
              onClick={handleRepliedToggle}
            >
              <MessageSquareReply className="size-3.5" />
              {replied ? "Replied ✓" : "Mark Replied"}
            </Button>
          </div>
        </div>

        <div className="space-y-3 border-t bg-muted/20 p-5">
          <Button
            className="w-full"
            onClick={handleCreateDraft}
            disabled={draftStatus === "loading"}
          >
            {draftStatus === "loading" ? (
              <>
                <Loader2 className="animate-spin" />
                Creating Draft...
              </>
            ) : draftStatus === "success" ? (
              <>
                <Check />
                Draft Created in Gmail
              </>
            ) : (
              <>
                <Mail />
                Create Gmail Draft
              </>
            )}
          </Button>

          <Button variant="outline" className="w-full" onClick={handleCopy}>
            {copied ? (
              <>
                <Check />
                Copied!
              </>
            ) : (
              <>
                <ClipboardCopy />
                Copy to Clipboard
              </>
            )}
          </Button>

          <Separator />

          <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            Rewrite with AI
          </p>

          <div className="grid grid-cols-1 gap-2">
            <Button
              variant="secondary"
              size="sm"
              className="justify-start"
              onClick={() => runGeneration("technical")}
              disabled={rewriteStatus !== null || genStatus === "loading"}
            >
              {rewriteStatus === "technical" ? (
                <Loader2 className="animate-spin" />
              ) : (
                <RefreshCw />
              )}
              More Technical
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="justify-start"
              onClick={() => runGeneration("business")}
              disabled={rewriteStatus !== null || genStatus === "loading"}
            >
              {rewriteStatus === "business" ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Send />
              )}
              More Business (Financial Cost)
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="justify-start"
              onClick={() => runGeneration("shorter")}
              disabled={rewriteStatus !== null || genStatus === "loading"}
            >
              {rewriteStatus === "shorter" ? (
                <Loader2 className="animate-spin" />
              ) : (
                <PenLine />
              )}
              Shorter
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
