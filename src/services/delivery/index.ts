// Phase 3: Gmail draft & webhook delivery integrations
export interface GmailDraftRequest {
  to: string;
  subject: string;
  body: string;
}

export interface GmailDraftResponse {
  draftId: string;
  success: boolean;
}
