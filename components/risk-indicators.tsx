import { RiskIndicator } from "@/lib/types";

export function RiskIndicators({ indicators }: { indicators: RiskIndicator[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {indicators.map((item) => (
        <div key={item.title} className="rounded-[24px] border border-line bg-slate-50 p-4">
          <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
              item.severity === "Critical"
                ? "bg-red-50 text-red-700"
                : item.severity === "High"
                  ? "bg-amber-50 text-amber-700"
                  : "bg-cyan-50 text-cyan-700"
            }`}
          >
            {item.severity}
          </span>
          <p className="mt-3 font-medium text-ink">{item.title}</p>
          <p className="mt-2 text-sm text-slate-600">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
