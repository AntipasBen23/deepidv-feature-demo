import { CaseStatus } from "@/lib/types";

export function formatTimestamp(timestamp: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(timestamp));
}

export function formatTimeOnly(timestamp: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(new Date(timestamp));
}

export function statusTone(status: CaseStatus) {
  switch (status) {
    case "Approved":
      return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    case "Rejected":
      return "bg-red-50 text-red-700 ring-red-200";
    case "Escalated":
      return "bg-amber-50 text-amber-700 ring-amber-200";
    case "Awaiting Recapture":
      return "bg-cyan-50 text-cyan-700 ring-cyan-200";
    case "In Review":
      return "bg-blue-50 text-blue-700 ring-blue-200";
    default:
      return "bg-slate-100 text-slate-700 ring-slate-200";
  }
}

export function riskTone(score: number) {
  if (score >= 80) {
    return "bg-red-50 text-red-700 ring-red-200";
  }
  if (score >= 60) {
    return "bg-amber-50 text-amber-700 ring-amber-200";
  }
  return "bg-emerald-50 text-emerald-700 ring-emerald-200";
}
