"use client";

import { useState } from "react";
import { mockLeads } from "@/data/mock-leads";
import { ActionPanel } from "@/components/dashboard/action-panel";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { LeadsSidebar } from "@/components/dashboard/leads-sidebar";
import { ProspectInsights } from "@/components/dashboard/prospect-insights";

export function DashboardShell() {
  const [selectedLeadId, setSelectedLeadId] = useState(mockLeads[0].id);
  const selectedLead = mockLeads.find((l) => l.id === selectedLeadId) ?? mockLeads[0];

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <DashboardHeader />

      <div className="flex flex-1 overflow-hidden">
        <LeadsSidebar
          leads={mockLeads}
          selectedLeadId={selectedLeadId}
          onSelectLead={setSelectedLeadId}
        />

        <ProspectInsights key={selectedLead.id} lead={selectedLead} />

        <ActionPanel key={`action-${selectedLead.id}`} lead={selectedLead} />
      </div>
    </div>
  );
}
