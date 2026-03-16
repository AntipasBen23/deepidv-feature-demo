export type CaseStatus =
  | "Queued"
  | "In Review"
  | "Escalated"
  | "Approved"
  | "Rejected"
  | "Awaiting Recapture";

export type ReviewActionType =
  | "Approve Identity"
  | "Reject Identity"
  | "Request Document Recapture"
  | "Escalate to Senior Analyst";

export type VerificationCase = {
  caseId: string;
  applicantId: string;
  status: CaseStatus;
  riskScore: number;
  flagReason: string;
  country: string;
  verificationType: string;
  createdAt: string;
  assignedReviewer: string;
  sessionId: string;
  priority: "Critical" | "High" | "Medium";
  ipRegion: string;
  documentType: string;
};

export type VerificationSignals = {
  caseId: string;
  documentScore: number;
  faceMatchScore: number;
  livenessScore: number;
  deepfakeScore: number;
  ocrConfidence: number;
  networkMatchScore: number;
  deviceRiskScore: number;
  watchlistMatch: number;
};

export type OcrFields = {
  fullName: string;
  documentNumber: string;
  dateOfBirth: string;
  issuingCountry: string;
  expirationDate: string;
};

export type VerificationEvidence = {
  caseId: string;
  documentImage: string;
  selfieImage: string;
  documentMetadata: {
    type: string;
    issuingAuthority: string;
    captureSource: string;
    resolution: string;
  };
  ocrFields: OcrFields;
};

export type VerificationEvent = {
  caseId: string;
  eventType: string;
  timestamp: string;
  details: string;
};

export type RiskIndicator = {
  caseId: string;
  title: string;
  severity: "Elevated" | "High" | "Critical";
  description: string;
};

export type InvestigationNote = {
  caseId: string;
  author: string;
  timestamp: string;
  comment: string;
};

export type AuditEntry = {
  caseId: string;
  action: string;
  actor: string;
  timestamp: string;
  details: string;
};
