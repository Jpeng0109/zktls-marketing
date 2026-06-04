"use client";

import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  ExternalLink,
  Globe,
  Layers,
  Lightbulb,
  Linkedin,
  MapPin,
  Twitter,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PORTAL_PROJECTS_URL, splitReferenceCaseWithLinks } from "@/lib/reference-case";
import { getSourceLabel, type Lead } from "@/types/lead";

interface ProspectInsightsProps {
  lead: Lead;
}

function SourcePlatformIcon({ source }: { source: Lead["source"] }) {
  if (source === "twitter") {
    return <Twitter className="size-4 text-sky-500" />;
  }
  return <Linkedin className="size-4 text-blue-600" />;
}

function ReferenceCaseContent({ text }: { text: string }) {
  const segments = splitReferenceCaseWithLinks(text);

  return (
    <p className="text-sm leading-relaxed text-muted-foreground">
      {segments.map((segment, index) =>
        segment.type === "link" ? (
          <Link
            key={index}
            href={PORTAL_PROJECTS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary"
          >
            {segment.value}
          </Link>
        ) : (
          <span key={index}>{segment.value}</span>
        )
      )}
    </p>
  );
}

export function ProspectInsights({ lead }: ProspectInsightsProps) {
  return (
    <section className="flex min-w-0 flex-1 flex-col overflow-hidden">
      <div className="border-b px-6 py-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">{lead.companyName}</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {lead.contactName} · {lead.contactTitle}
            </p>
          </div>
          <Badge variant="outline">{lead.industry}</Badge>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Building2 className="size-4 text-muted-foreground" />
                Company Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {lead.companyProfile.description}
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Users className="size-3.5" />
                  {lead.companyProfile.size}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  {lead.companyProfile.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="size-3.5" />
                  {lead.companyProfile.website}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <SourcePlatformIcon source={lead.sourceContent.platform} />
                Source Signal · {getSourceLabel(lead.sourceContent.platform)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border bg-muted/30 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{lead.sourceContent.author}</p>
                    <p className="text-xs text-muted-foreground">{lead.sourceContent.handle}</p>
                  </div>
                  <a
                    href={lead.sourceContent.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    View original
                    <ExternalLink className="size-3" />
                  </a>
                </div>
                <blockquote className="border-l-2 border-primary/30 pl-3 text-sm leading-relaxed italic">
                  &ldquo;{lead.sourceContent.text}&rdquo;
                </blockquote>
                <p className="mt-2 text-[10px] text-muted-foreground">
                  Posted{" "}
                  {new Date(lead.sourceContent.postedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </CardContent>
          </Card>

          <div>
            <div className="mb-3 flex items-center gap-2">
              <Lightbulb className="size-4 text-amber-500" />
              <h3 className="text-sm font-semibold">AI Diagnostic · Pain-Point Map</h3>
            </div>

            <div className="space-y-4">
              <Card className="border-amber-200/60 bg-amber-50/50">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-sm text-amber-900">
                    <AlertTriangle className="size-4" />
                    Their Current Web2 Data Bottleneck
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-amber-950/80">
                    {lead.diagnostic.bottleneck}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-emerald-200/60 bg-emerald-50/50">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-sm text-emerald-900">
                    <Lightbulb className="size-4" />
                    How zkTLS / zkFetch Solves It (No APIs Required)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-emerald-950/80">
                    {lead.diagnostic.solution}
                  </p>
                </CardContent>
              </Card>

              <div className="rounded-lg border border-dashed bg-muted/20 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Reference Case
                  </p>
                  <Link
                    href={PORTAL_PROJECTS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[10px] font-medium text-primary hover:underline"
                  >
                    View on portal
                    <ExternalLink className="size-3" />
                  </Link>
                </div>
                <ReferenceCaseContent text={lead.diagnostic.useCaseExample} />
              </div>

              <Card className="border-primary/20 bg-primary/5">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-sm text-primary">
                    <Layers className="size-4" />
                    Portal Schema Match
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="default">{lead.portalSchema.name}</Badge>
                    <Badge variant="outline">{lead.portalSchema.category}</Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {lead.portalSchema.description}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground/80">
                    <span className="font-medium text-foreground">Why this match: </span>
                    {lead.portalSchema.matchRationale}
                  </p>
                  <a
                    href={lead.portalSchema.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    View schema on portal
                    <ExternalLink className="size-3.5" />
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
