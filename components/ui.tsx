import { ReactNode } from "react";
import { CaseStatus } from "@/lib/types";
import { riskTone, statusTone } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.25em] text-steel">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">{title}</h2>
      <p className="mt-2 max-w-3xl text-sm text-slate-600">{description}</p>
    </div>
  );
}

export function Panel({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-[26px] border border-line bg-white p-5 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function StatCard({
  label,
  value,
  delta
}: {
  label: string;
  value: string;
  delta: string;
}) {
  return (
    <Panel className="bg-[linear-gradient(180deg,_#fff,_#f8fbff)]">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-ink">{value}</p>
      <p className="mt-2 text-sm text-steel">{delta}</p>
    </Panel>
  );
}

export function StatusPill({ status }: { status: CaseStatus }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusTone(status)}`}>
      {status}
    </span>
  );
}

export function RiskBadge({ score }: { score: number }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${riskTone(score)}`}>
      Risk {score}
    </span>
  );
}
