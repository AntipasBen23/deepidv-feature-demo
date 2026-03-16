import { VerificationEvent } from "@/lib/types";
import { formatTimeOnly } from "@/lib/utils";

export function Timeline({ events }: { events: VerificationEvent[] }) {
  return (
    <div className="space-y-4">
      {events.map((event, index) => (
        <div key={`${event.caseId}-${event.timestamp}-${event.eventType}`} className="flex gap-4">
          <div className="flex w-20 shrink-0 flex-col items-end">
            <p className="text-sm font-medium text-ink">{formatTimeOnly(event.timestamp)}</p>
            {index !== events.length - 1 ? <div className="mt-2 h-full w-px bg-slate-200" /> : null}
          </div>
          <div className="flex min-h-16 flex-1 gap-3 rounded-[22px] border border-line bg-slate-50 p-4">
            <div className="mt-1 h-3 w-3 rounded-full bg-cyan shadow-[0_0_0_6px_rgba(34,211,238,0.16)]" />
            <div>
              <p className="font-medium text-ink">{event.eventType}</p>
              <p className="mt-1 text-sm text-slate-600">{event.details}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
