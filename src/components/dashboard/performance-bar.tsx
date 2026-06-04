"use client";

import { useEffect, useState } from "react";
import { BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { FeedbackAnalytics } from "@/services/feedback/types";

export function PerformanceBar() {
  const [analytics, setAnalytics] = useState<FeedbackAnalytics | null>(null);

  useEffect(() => {
    fetch("/api/feedback/analytics")
      .then((r) => r.json())
      .then((data: { analytics: FeedbackAnalytics }) => setAnalytics(data.analytics))
      .catch(() => setAnalytics(null));
  }, []);

  if (!analytics || analytics.totalEntries === 0) {
    return (
      <Badge variant="outline" className="gap-1.5 font-normal">
        <BarChart3 className="size-3" />
        No feedback logged yet
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className="gap-1.5 font-normal" title={analytics.recommendation}>
      <BarChart3 className="size-3" />
      {analytics.overallActionRate}% action rate
      {analytics.topPerformingStyle && ` · Best: ${analytics.topPerformingStyle}`}
    </Badge>
  );
}
