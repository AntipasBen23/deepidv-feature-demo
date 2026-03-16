import { AuditFeed } from "@/components/audit-feed";
import { Panel, SectionHeading } from "@/components/ui";
import { fetchAuditEntries } from "@/lib/mock-api";

export default async function AuditPage() {
  const auditEntries = await fetchAuditEntries();

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Audit Logs"
        title="Reviewer assignments, decisions, notes, and status changes"
        description="This feed simulates the compliance-facing audit trail required for internal governance and customer reporting."
      />
      <Panel>
        <AuditFeed entries={auditEntries} />
      </Panel>
    </div>
  );
}
