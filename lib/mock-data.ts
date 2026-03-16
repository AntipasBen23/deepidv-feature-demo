import {
  AuditEntry,
  InvestigationNote,
  RiskIndicator,
  VerificationCase,
  VerificationEvidence,
  VerificationEvent,
  VerificationSignals
} from "@/lib/types";

function mockAsset(title: string, accent: string, subtitle: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0F172A" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#bg)" rx="48" />
      <rect x="72" y="72" width="1056" height="756" rx="36" fill="rgba(248,250,252,0.12)" stroke="rgba(248,250,252,0.18)" />
      <text x="96" y="180" fill="#F8FAFC" font-size="60" font-family="Arial, sans-serif" font-weight="700">${title}</text>
      <text x="96" y="250" fill="#CFFAFE" font-size="30" font-family="Arial, sans-serif">${subtitle}</text>
      <rect x="96" y="320" width="420" height="300" rx="28" fill="rgba(248,250,252,0.12)" />
      <rect x="560" y="320" width="540" height="72" rx="16" fill="rgba(248,250,252,0.10)" />
      <rect x="560" y="432" width="460" height="72" rx="16" fill="rgba(248,250,252,0.10)" />
      <rect x="560" y="544" width="390" height="72" rx="16" fill="rgba(248,250,252,0.10)" />
      <circle cx="306" cy="432" r="88" fill="rgba(248,250,252,0.2)" />
      <rect x="194" y="540" width="224" height="36" rx="18" fill="rgba(248,250,252,0.16)" />
      <text x="96" y="760" fill="#E2E8F0" font-size="26" font-family="Arial, sans-serif">deepidv mocked evidence asset</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const verificationCases: VerificationCase[] = [
  {
    caseId: "CASE-2026-10482",
    applicantId: "M***** T*****",
    status: "In Review",
    riskScore: 62,
    flagReason: "Biometric score near threshold with cross-border network mismatch",
    country: "Canada",
    verificationType: "Passport",
    createdAt: "2026-03-16T10:21:14Z",
    assignedReviewer: "Analyst 482",
    sessionId: "SID-7BF2-19AA",
    priority: "High",
    ipRegion: "Bucharest, Romania",
    documentType: "Passport"
  },
  {
    caseId: "CASE-2026-10491",
    applicantId: "J***** R*****",
    status: "Queued",
    riskScore: 84,
    flagReason: "Document number reused across three recent attempts",
    country: "United States",
    verificationType: "Driver License",
    createdAt: "2026-03-16T09:05:31Z",
    assignedReviewer: "Unassigned",
    sessionId: "SID-1AD9-4CC2",
    priority: "Critical",
    ipRegion: "Lagos, Nigeria",
    documentType: "Driver License"
  },
  {
    caseId: "CASE-2026-10476",
    applicantId: "A***** K*****",
    status: "Escalated",
    riskScore: 77,
    flagReason: "Deepfake probability exceeds policy threshold",
    country: "United Kingdom",
    verificationType: "Passport",
    createdAt: "2026-03-15T18:14:08Z",
    assignedReviewer: "Senior Analyst 204",
    sessionId: "SID-5CE0-2BB1",
    priority: "Critical",
    ipRegion: "London, United Kingdom",
    documentType: "Passport"
  },
  {
    caseId: "CASE-2026-10463",
    applicantId: "S***** L*****",
    status: "Awaiting Recapture",
    riskScore: 55,
    flagReason: "Document glare prevented high-confidence OCR extraction",
    country: "Germany",
    verificationType: "National ID",
    createdAt: "2026-03-15T13:49:22Z",
    assignedReviewer: "Analyst 119",
    sessionId: "SID-8AA2-912D",
    priority: "Medium",
    ipRegion: "Berlin, Germany",
    documentType: "National ID"
  },
  {
    caseId: "CASE-2026-10458",
    applicantId: "R***** D*****",
    status: "Rejected",
    riskScore: 91,
    flagReason: "Watchlist alignment with repeated device fingerprint usage",
    country: "France",
    verificationType: "Residence Permit",
    createdAt: "2026-03-15T11:02:41Z",
    assignedReviewer: "Analyst 482",
    sessionId: "SID-4DE4-6F23",
    priority: "Critical",
    ipRegion: "Lyon, France",
    documentType: "Residence Permit"
  }
];

export const verificationSignals: Record<string, VerificationSignals> = {
  "CASE-2026-10482": {
    caseId: "CASE-2026-10482",
    documentScore: 83,
    faceMatchScore: 72,
    livenessScore: 94,
    deepfakeScore: 18,
    ocrConfidence: 88,
    networkMatchScore: 34,
    deviceRiskScore: 76,
    watchlistMatch: 7
  },
  "CASE-2026-10491": {
    caseId: "CASE-2026-10491",
    documentScore: 61,
    faceMatchScore: 67,
    livenessScore: 91,
    deepfakeScore: 29,
    ocrConfidence: 82,
    networkMatchScore: 22,
    deviceRiskScore: 93,
    watchlistMatch: 48
  },
  "CASE-2026-10476": {
    caseId: "CASE-2026-10476",
    documentScore: 79,
    faceMatchScore: 88,
    livenessScore: 82,
    deepfakeScore: 74,
    ocrConfidence: 90,
    networkMatchScore: 71,
    deviceRiskScore: 52,
    watchlistMatch: 19
  },
  "CASE-2026-10463": {
    caseId: "CASE-2026-10463",
    documentScore: 58,
    faceMatchScore: 93,
    livenessScore: 96,
    deepfakeScore: 9,
    ocrConfidence: 51,
    networkMatchScore: 86,
    deviceRiskScore: 41,
    watchlistMatch: 3
  },
  "CASE-2026-10458": {
    caseId: "CASE-2026-10458",
    documentScore: 44,
    faceMatchScore: 64,
    livenessScore: 87,
    deepfakeScore: 39,
    ocrConfidence: 73,
    networkMatchScore: 28,
    deviceRiskScore: 95,
    watchlistMatch: 86
  }
};

export const verificationEvidence: Record<string, VerificationEvidence> = {
  "CASE-2026-10482": {
    caseId: "CASE-2026-10482",
    documentImage: mockAsset("Passport Capture", "#3B82F6", "Government of Canada"),
    selfieImage: mockAsset("Selfie Capture", "#22D3EE", "Passive liveness session"),
    documentMetadata: {
      type: "Passport",
      issuingAuthority: "Government of Canada",
      captureSource: "Mobile camera upload",
      resolution: "2400 x 1600"
    },
    ocrFields: {
      fullName: "Michael Turner",
      documentNumber: "CA7742198",
      dateOfBirth: "1992-08-14",
      issuingCountry: "Canada",
      expirationDate: "2031-05-22"
    }
  },
  "CASE-2026-10491": {
    caseId: "CASE-2026-10491",
    documentImage: mockAsset("Driver License Capture", "#3B82F6", "California DMV template"),
    selfieImage: mockAsset("Selfie Capture", "#22D3EE", "Browser capture flow"),
    documentMetadata: {
      type: "Driver License",
      issuingAuthority: "State of California",
      captureSource: "Web upload",
      resolution: "2048 x 1365"
    },
    ocrFields: {
      fullName: "James Rivera",
      documentNumber: "D8074121",
      dateOfBirth: "1988-03-05",
      issuingCountry: "United States",
      expirationDate: "2029-12-18"
    }
  }
};

export const verificationEvents: VerificationEvent[] = [
  {
    caseId: "CASE-2026-10482",
    eventType: "Document Uploaded",
    timestamp: "2026-03-16T10:21:03Z",
    details: "Canadian passport front image captured via mobile SDK."
  },
  {
    caseId: "CASE-2026-10482",
    eventType: "OCR Extraction Completed",
    timestamp: "2026-03-16T10:21:07Z",
    details: "OCR confidence 88% with full field extraction."
  },
  {
    caseId: "CASE-2026-10482",
    eventType: "Face Capture Initiated",
    timestamp: "2026-03-16T10:21:10Z",
    details: "Passive selfie capture started."
  },
  {
    caseId: "CASE-2026-10482",
    eventType: "Liveness Challenge Completed",
    timestamp: "2026-03-16T10:21:12Z",
    details: "Liveness confidence returned at 94%."
  },
  {
    caseId: "CASE-2026-10482",
    eventType: "Face Comparison Result",
    timestamp: "2026-03-16T10:21:13Z",
    details: "Face comparison score returned: 72%."
  },
  {
    caseId: "CASE-2026-10482",
    eventType: "Risk Score Generated",
    timestamp: "2026-03-16T10:21:14Z",
    details: "Overall fraud risk scored at 62."
  },
  {
    caseId: "CASE-2026-10482",
    eventType: "Case Flagged for Review",
    timestamp: "2026-03-16T10:21:14Z",
    details: "Network location did not align with issuing country."
  },
  {
    caseId: "CASE-2026-10482",
    eventType: "Reviewer Assigned",
    timestamp: "2026-03-16T10:22:11Z",
    details: "Assigned to Analyst 482."
  },
  {
    caseId: "CASE-2026-10491",
    eventType: "Document Uploaded",
    timestamp: "2026-03-16T09:05:19Z",
    details: "Driver license image uploaded through browser flow."
  },
  {
    caseId: "CASE-2026-10491",
    eventType: "Case Flagged for Review",
    timestamp: "2026-03-16T09:05:31Z",
    details: "Document number reused across prior attempts."
  }
];

export const relatedRiskIndicators: RiskIndicator[] = [
  {
    caseId: "CASE-2026-10482",
    title: "Device fingerprint reused",
    severity: "High",
    description: "Fingerprint dv_4c19ae7 appeared in four verifications over the last 48 hours."
  },
  {
    caseId: "CASE-2026-10482",
    title: "IP cluster linkage",
    severity: "Elevated",
    description: "IP range has prior association with account opening fraud in Eastern Europe."
  },
  {
    caseId: "CASE-2026-10482",
    title: "Cross-border session behavior",
    severity: "High",
    description: "Applicant country is Canada while session originated from Bucharest, Romania."
  },
  {
    caseId: "CASE-2026-10491",
    title: "Document number reuse",
    severity: "Critical",
    description: "Same license number was used by three distinct applicants in 24 hours."
  }
];

export const investigationNotes: InvestigationNote[] = [
  {
    caseId: "CASE-2026-10482",
    author: "Analyst 482",
    timestamp: "2026-03-16T10:24:19Z",
    comment: "Face match is borderline but liveness is strong. Network origin remains the main anomaly."
  },
  {
    caseId: "CASE-2026-10482",
    author: "Analyst 482",
    timestamp: "2026-03-16T10:25:44Z",
    comment: "Document metadata appears clean. Need manual comparison against selfie posture and hairline."
  }
];

export const auditEntries: AuditEntry[] = [
  {
    caseId: "CASE-2026-10482",
    action: "Reviewer Assigned",
    actor: "System",
    timestamp: "2026-03-16T10:22:11Z",
    details: "Analyst 482 assigned after rules engine escalation."
  },
  {
    caseId: "CASE-2026-10482",
    action: "Status Updated",
    actor: "Analyst 482",
    timestamp: "2026-03-16T10:23:02Z",
    details: "Case moved from Queued to In Review."
  },
  {
    caseId: "CASE-2026-10482",
    action: "Note Added",
    actor: "Analyst 482",
    timestamp: "2026-03-16T10:24:19Z",
    details: "Initial manual review note logged."
  },
  {
    caseId: "CASE-2026-10458",
    action: "Decision Submitted",
    actor: "Analyst 482",
    timestamp: "2026-03-15T11:26:54Z",
    details: "Reject Identity due to watchlist match and reused device."
  }
];

export const dashboardStats = [
  { label: "Flagged Cases", value: "128", delta: "+14 today" },
  { label: "Avg Review Time", value: "7m 42s", delta: "-11% week-over-week" },
  { label: "Escalation Rate", value: "18%", delta: "+2.1 pts" },
  { label: "False Positive Drift", value: "3.4%", delta: "Within SLA" }
];

export function getCaseById(caseId: string) {
  return verificationCases.find((item) => item.caseId === caseId);
}

export function getSignalsForCase(caseId: string) {
  return verificationSignals[caseId];
}

export function getEvidenceForCase(caseId: string) {
  return verificationEvidence[caseId];
}

export function getEventsForCase(caseId: string) {
  return verificationEvents
    .filter((item) => item.caseId === caseId)
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp));
}

export function getRiskIndicatorsForCase(caseId: string) {
  return relatedRiskIndicators.filter((item) => item.caseId === caseId);
}

export function getNotesForCase(caseId: string) {
  return investigationNotes
    .filter((item) => item.caseId === caseId)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}

export function getAuditForCase(caseId: string) {
  return auditEntries
    .filter((item) => item.caseId === caseId)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}
