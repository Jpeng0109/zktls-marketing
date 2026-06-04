"use client";

import { Building2, Linkedin, Twitter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
  getIntentScoreColor,
  getIntentScoreLabel,
  getSourceLabel,
  type Lead,
} from "@/types/lead";

interface LeadsSidebarProps {
  leads: Lead[];
  selectedLeadId: string;
  onSelectLead: (id: string) => void;
}

function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

function SourceIcon({ source }: { source: Lead["source"] }) {
  if (source === "twitter") {
    return <Twitter className="size-3" />;
  }
  return <Linkedin className="size-3" />;
}

export function LeadsSidebar({ leads, selectedLeadId, onSelectLead }: LeadsSidebarProps) {
  return (
    <aside className="flex w-80 shrink-0 flex-col border-r bg-sidebar">
      <div className="border-b border-sidebar-border px-4 py-4">
        <h2 className="text-sm font-semibold">Discovered Leads</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          AI-scouted prospects awaiting your review
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-2 p-3">
          {leads.map((lead) => {
            const isSelected = lead.id === selectedLeadId;

            return (
              <button
                key={lead.id}
                type="button"
                onClick={() => onSelectLead(lead.id)}
                className={cn(
                  "w-full rounded-lg border p-3 text-left transition-all",
                  isSelected
                    ? "border-primary/40 bg-primary/5 shadow-sm ring-1 ring-primary/20"
                    : "border-transparent bg-card hover:border-border hover:bg-accent/50"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="size-3.5 shrink-0 text-muted-foreground" />
                      <span className="truncate text-sm font-medium">{lead.companyName}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {lead.contactName} · {lead.contactTitle}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                      getIntentScoreColor(lead.intentScore)
                    )}
                  >
                    {getIntentScoreLabel(lead.intentScore)}
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <Badge variant="outline" className="text-[10px] font-normal">
                    {lead.industry}
                  </Badge>
                  <Badge variant="secondary" className="gap-1 text-[10px] font-normal">
                    <SourceIcon source={lead.source} />
                    {getSourceLabel(lead.source)}
                  </Badge>
                </div>

                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {lead.sourceContent.text}
                </p>

                <p className="mt-2 text-[10px] text-muted-foreground/70">
                  {formatRelativeDate(lead.discoveredAt)}
                </p>
              </button>
            );
          })}
        </div>
      </ScrollArea>
    </aside>
  );
}
