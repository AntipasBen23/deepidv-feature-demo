import { CaseTable } from "@/components/case-table";
import { Panel, SectionHeading } from "@/components/ui";
import { fetchVerificationCases } from "@/lib/mock-api";

export default async function QueuePage() {
  const verificationCases = await fetchVerificationCases();

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Verification Queue"
        title="Flagged identity verifications awaiting review"
        description="Filter by status, country, reviewer, and sort order to prioritize fraud and compliance workload."
      />
      <Panel>
        <CaseTable cases={verificationCases} />
      </Panel>
    </div>
  );
}
