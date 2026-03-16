import { notFound } from "next/navigation";
import { AuditFeed } from "@/components/audit-feed";
import { DecisionPanel } from "@/components/decision-panel";
import { EvidenceViewer } from "@/components/evidence-viewer";
import { NotesFeed } from "@/components/notes-feed";
import { RiskIndicators } from "@/components/risk-indicators";
import { SignalPanel } from "@/components/signal-panel";
import { Timeline } from "@/components/timeline";
import { Panel, RiskBadge, SectionHeading, StatusPill } from "@/components/ui";
import { fetchCaseBundle } from "@/lib/mock-api";
import { formatTimestamp } from "@/lib/utils";

export default async function CaseDetailPage({
  params
}: {
  params: Promise<{ caseId: string }>;
}) {
  const { caseId } = await params;
  const { record, signals, evidence, events, indicators, notes, audit } = await fetchCaseBundle(caseId);

  if (!record) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[30px] border border-line bg-[linear-gradient(135deg,#ffffff,#eef6ff)] p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-steel">Case Detail Investigation View</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">{record.caseId}</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">{record.flagReason}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <StatusPill status={record.status} />
            <RiskBadge score={record.riskScore} />
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetaCard label="Applicant Identifier" value={record.applicantId} />
          <MetaCard label="Country" value={record.country} />
          <MetaCard label="Session ID" value={record.sessionId} />
          <MetaCard label="Assigned Reviewer" value={record.assignedReviewer} />
          <MetaCard label="Created Timestamp" value={formatTimestamp(record.createdAt)} />
          <MetaCard label="Verification Type" value={record.verificationType} />
          <MetaCard label="Document Type" value={record.documentType} />
          <MetaCard label="IP Region" value={record.ipRegion} />
        </div>
      </section>

      <section className="grid gap-6 2xl:grid-cols-[0.95fr_1.35fr_0.8fr]">
        <Panel>
          <SectionHeading
            eyebrow="Signal Analysis"
            title="Verification signals and thresholds"
            description="Analyst-friendly confidence bars expose pass/fail status and highlight which checks caused the review."
          />
          <div className="mt-6">{signals ? <SignalPanel signals={signals} /> : null}</div>
        </Panel>
        <Panel>
          <SectionHeading
            eyebrow="Identity Evidence"
            title="Submitted document, selfie, OCR extraction, and metadata"
            description="Evidence is grouped for fast visual comparison without forcing analysts into low-level logs."
          />
          <div className="mt-6">
            <EvidenceViewer evidence={evidence} />
          </div>
        </Panel>
        <DecisionPanel />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel>
          <SectionHeading
            eyebrow="Verification Timeline"
            title="Chronological event history"
            description="A structured timeline shows how the verification progressed from document capture to manual review."
          />
          <div className="mt-6">
            <Timeline events={events} />
          </div>
        </Panel>
        <div className="space-y-6">
          <Panel>
            <SectionHeading
              eyebrow="Related Risk Indicators"
              title="Cross-signal fraud context"
              description="Device, network, and reuse indicators help reviewers detect broader fraud patterns around the case."
            />
            <div className="mt-6">
              <RiskIndicators indicators={indicators} />
            </div>
          </Panel>
          <Panel>
            <SectionHeading
              eyebrow="Investigation Notes"
              title="Reviewer observations"
              description="Notes capture decision rationale and preserve contextual commentary for later audit."
            />
            <div className="mt-6">
              <NotesFeed notes={notes} />
            </div>
          </Panel>
        </div>
      </section>

      <section>
        <Panel>
          <SectionHeading
            eyebrow="Audit Log"
            title="Investigation action history"
            description="All reviewer assignments, notes, escalations, and decisions are preserved in a structured audit feed."
          />
          <div className="mt-6">
            <AuditFeed entries={audit} />
          </div>
        </Panel>
      </section>
    </div>
  );
}

function MetaCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-line bg-white p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-2 font-medium text-ink">{value}</p>
    </div>
  );
}
