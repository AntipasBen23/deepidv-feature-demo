import {
  auditEntries,
  dashboardStats,
  getAuditForCase,
  getCaseById,
  getEvidenceForCase,
  getEventsForCase,
  getNotesForCase,
  getRiskIndicatorsForCase,
  getSignalsForCase,
  verificationCases
} from "@/lib/mock-data";

async function delay() {
  await new Promise((resolve) => setTimeout(resolve, 80));
}

export async function fetchDashboardStats() {
  await delay();
  return dashboardStats;
}

export async function fetchVerificationCases() {
  await delay();
  return verificationCases;
}

export async function fetchAuditEntries() {
  await delay();
  return [...auditEntries].sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}

export async function fetchCaseBundle(caseId: string) {
  await delay();

  return {
    record: getCaseById(caseId),
    signals: getSignalsForCase(caseId),
    evidence: getEvidenceForCase(caseId),
    events: getEventsForCase(caseId),
    indicators: getRiskIndicatorsForCase(caseId),
    notes: getNotesForCase(caseId),
    audit: getAuditForCase(caseId)
  };
}
