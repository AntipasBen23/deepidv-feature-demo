import Link from "next/link";
import { AuditFeed } from "@/components/audit-feed";
import { Panel, RiskBadge, SectionHeading, StatCard, StatusPill } from "@/components/ui";
import { fetchAuditEntries, fetchDashboardStats, fetchVerificationCases } from "@/lib/mock-api";

export default async function DashboardPage() {
  const [stats, cases, auditEntries] = await Promise.all([
    fetchDashboardStats(),
    fetchVerificationCases(),
    fetchAuditEntries()
  ]);
  const spotlightCases = cases.slice(0, 3);

  return (
    <div className="space-y-8">
      <section className="rounded-[30px] border border-line bg-[linear-gradient(135deg,#0f172a,#102a43_54%,#164e63)] p-6 text-white md:p-8">
        <p className="text-xs uppercase tracking-[0.32em] text-cyan-300">Operations Overview</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight">
              Review flagged identity verifications with evidence, signal context, and auditable decisions.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
              Case Inspector aggregates biometric, document, device, and network signals into a structured manual review workflow for fraud and compliance teams.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/queue" className="rounded-full bg-cyan px-5 py-3 text-sm font-semibold text-slate-950">
                Open Verification Queue
              </Link>
              <Link
                href="/cases/CASE-2026-10482"
                className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white"
              >
                Inspect Example Case
              </Link>
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Current Pressure Points</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li>Network mismatch is the dominant manual-review trigger this week.</li>
              <li>Borderline face match scores are clustering in passport flows.</li>
              <li>Analysts need faster access to cross-case device reuse evidence.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel>
          <SectionHeading
            eyebrow="Priority Queue"
            title="Cases requiring immediate analyst attention"
            description="Analyst-facing queue summary showing live workload and triage context."
          />
          <div className="mt-6 space-y-4">
            {spotlightCases.map((item) => (
              <div key={item.caseId} className="rounded-[24px] border border-line bg-slate-50 p-4">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <Link href={`/cases/${item.caseId}`} className="text-lg font-semibold text-steel">
                      {item.caseId}
                    </Link>
                    <p className="mt-1 text-sm text-slate-600">{item.flagReason}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <StatusPill status={item.status} />
                    <RiskBadge score={item.riskScore} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel className="bg-slate-50">
          <SectionHeading
            eyebrow="Audit Snapshot"
            title="Recent reviewer actions"
            description="Structured activity feed to support internal governance and compliance review."
          />
          <div className="mt-6">
            <AuditFeed entries={auditEntries.slice(0, 3)} />
          </div>
          <div className="mt-4 text-sm text-slate-500">
            Full audit activity is available in the Audit Logs section.
          </div>
        </Panel>
      </section>
    </div>
  );
}
