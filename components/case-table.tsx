"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { RiskBadge, StatusPill } from "@/components/ui";
import { VerificationCase } from "@/lib/types";
import { formatTimestamp } from "@/lib/utils";

type Filters = {
  status: string;
  country: string;
  reviewer: string;
  verificationType: string;
  minRisk: string;
  sortBy: "riskScore" | "createdAt" | "country" | "priority";
};

export function CaseTable({ cases }: { cases: VerificationCase[] }) {
  const [filters, setFilters] = useState<Filters>({
    status: "All",
    country: "All",
    reviewer: "All",
    verificationType: "All",
    minRisk: "0",
    sortBy: "riskScore"
  });

  const filteredCases = useMemo(() => {
    const nextCases = cases.filter((item) => {
      return (
        (filters.status === "All" || item.status === filters.status) &&
        (filters.country === "All" || item.country === filters.country) &&
        (filters.reviewer === "All" || item.assignedReviewer === filters.reviewer) &&
        (filters.verificationType === "All" || item.verificationType === filters.verificationType) &&
        item.riskScore >= Number(filters.minRisk)
      );
    });

    return nextCases.sort((a, b) => {
      if (filters.sortBy === "createdAt") {
        return b.createdAt.localeCompare(a.createdAt);
      }
      if (filters.sortBy === "country") {
        return a.country.localeCompare(b.country);
      }
      if (filters.sortBy === "priority") {
        const priorityRank = {
          Critical: 3,
          High: 2,
          Medium: 1
        };

        return priorityRank[b.priority] - priorityRank[a.priority];
      }
      return b.riskScore - a.riskScore;
    });
  }, [cases, filters]);

  const countries = Array.from(new Set(cases.map((item) => item.country)));
  const reviewers = Array.from(new Set(cases.map((item) => item.assignedReviewer)));
  const statuses = Array.from(new Set(cases.map((item) => item.status)));
  const verificationTypes = Array.from(new Set(cases.map((item) => item.verificationType)));

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
        <Select
          label="Status"
          value={filters.status}
          onChange={(value) => setFilters((current) => ({ ...current, status: value }))}
          options={["All", ...statuses]}
        />
        <Select
          label="Country"
          value={filters.country}
          onChange={(value) => setFilters((current) => ({ ...current, country: value }))}
          options={["All", ...countries]}
        />
        <Select
          label="Reviewer"
          value={filters.reviewer}
          onChange={(value) => setFilters((current) => ({ ...current, reviewer: value }))}
          options={["All", ...reviewers]}
        />
        <Select
          label="Verification Type"
          value={filters.verificationType}
          onChange={(value) => setFilters((current) => ({ ...current, verificationType: value }))}
          options={["All", ...verificationTypes]}
        />
        <Select
          label="Min Risk"
          value={filters.minRisk}
          onChange={(value) => setFilters((current) => ({ ...current, minRisk: value }))}
          options={["0", "50", "60", "70", "80"]}
        />
        <Select
          label="Sort"
          value={filters.sortBy}
          onChange={(value) =>
            setFilters((current) => ({ ...current, sortBy: value as Filters["sortBy"] }))
          }
          options={["riskScore", "createdAt", "priority", "country"]}
        />
      </div>
      <div className="overflow-hidden rounded-[26px] border border-line">
        <div className="flex items-center justify-between border-b border-line bg-slate-50 px-4 py-3 text-xs uppercase tracking-[0.16em] text-slate-500">
          <span>{filteredCases.length} cases</span>
          <span>Signal correlation ready for analyst review</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-[0.16em] text-slate-500">
              <tr>
                <th className="px-4 py-4">Case ID</th>
                <th className="px-4 py-4">Applicant</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Risk Score</th>
                <th className="px-4 py-4">Flag Reason</th>
                <th className="px-4 py-4">Country</th>
                <th className="px-4 py-4">Created</th>
                <th className="px-4 py-4">Reviewer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredCases.map((item) => (
                <tr key={item.caseId} className="transition hover:bg-slate-50/80">
                  <td className="px-4 py-4 font-semibold text-ink">
                    <Link href={`/cases/${item.caseId}`} className="text-steel hover:text-cyan">
                      {item.caseId}
                    </Link>
                  </td>
                  <td className="px-4 py-4">{item.applicantId}</td>
                  <td className="px-4 py-4">
                    <StatusPill status={item.status} />
                  </td>
                  <td className="px-4 py-4">
                    <RiskBadge score={item.riskScore} />
                  </td>
                  <td className="max-w-xs px-4 py-4 text-slate-600">{item.flagReason}</td>
                  <td className="px-4 py-4">{item.country}</td>
                  <td className="px-4 py-4 text-slate-600">{formatTimestamp(item.createdAt)}</td>
                  <td className="px-4 py-4">{item.assignedReviewer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Select({
  label,
  value,
  options,
  onChange
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="rounded-2xl border border-line bg-white px-4 py-3 shadow-sm">
      <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-500">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full bg-transparent text-sm text-ink outline-none"
      >
        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}
