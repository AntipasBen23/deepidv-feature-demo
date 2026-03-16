import { AuditEntry } from "@/lib/types";
import { formatTimestamp } from "@/lib/utils";

export function AuditFeed({ entries }: { entries: AuditEntry[] }) {
  return (
    <div className="space-y-3">
      {entries.map((entry) => (
        <div key={`${entry.caseId}-${entry.timestamp}-${entry.action}`} className="rounded-[24px] border border-line bg-white p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-medium text-ink">{entry.action}</p>
              <p className="mt-1 text-sm text-slate-500">{entry.actor}</p>
            </div>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
              {formatTimestamp(entry.timestamp)}
            </p>
          </div>
          <p className="mt-3 text-sm text-slate-700">{entry.details}</p>
        </div>
      ))}
    </div>
  );
}
