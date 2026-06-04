"use client";

import { Radar, Shield, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PerformanceBar } from "@/components/dashboard/performance-bar";

export function DashboardHeader() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b bg-card px-6">
      <div className="flex items-center gap-3">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Shield className="size-4" />
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-tight">zkTLS Growth Dashboard</h1>
          <p className="text-xs text-muted-foreground">Human-in-the-loop B2B outreach</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <PerformanceBar />
        <Badge variant="outline" className="gap-1.5 font-normal">
          <Radar className="size-3" />
          Pipeline Active
        </Badge>
        <Badge variant="secondary" className="gap-1.5 font-normal">
          <Sparkles className="size-3" />
          5 leads queued
        </Badge>
      </div>
    </header>
  );
}
