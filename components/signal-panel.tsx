import { VerificationSignals } from "@/lib/types";

const signalRows = [
  { key: "documentScore", label: "Document Authenticity", threshold: 80, inverse: false },
  { key: "faceMatchScore", label: "Face Match", threshold: 75, inverse: false },
  { key: "livenessScore", label: "Liveness", threshold: 85, inverse: false },
  { key: "deepfakeScore", label: "Deepfake Probability", threshold: 30, inverse: true },
  { key: "ocrConfidence", label: "OCR Confidence", threshold: 80, inverse: false },
  { key: "networkMatchScore", label: "Network Location Match", threshold: 65, inverse: false },
  { key: "deviceRiskScore", label: "Device Fingerprint Risk", threshold: 60, inverse: true },
  { key: "watchlistMatch", label: "Watchlist Match", threshold: 25, inverse: true }
] as const;

export function SignalPanel({ signals }: { signals: VerificationSignals }) {
  return (
    <div className="space-y-4">
      {signalRows.map((signal) => {
        const value = signals[signal.key];
        const passing = signal.inverse ? value <= signal.threshold : value >= signal.threshold;

        return (
          <div key={signal.key} className="rounded-2xl border border-line bg-slate-50/80 p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-ink">{signal.label}</p>
                <p className="mt-1 text-xs text-slate-500">
                  Threshold {signal.inverse ? "max" : "min"} {signal.threshold}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-ink">{value}%</p>
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                    passing
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {passing ? "Pass" : "Fail"}
                </span>
              </div>
            </div>
            <div className="mt-3 h-2 rounded-full bg-slate-200">
              <div
                className={`h-2 rounded-full ${
                  passing
                    ? "bg-[linear-gradient(90deg,#10B981,#22D3EE)]"
                    : "bg-[linear-gradient(90deg,#F59E0B,#EF4444)]"
                }`}
                style={{ width: `${value}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
