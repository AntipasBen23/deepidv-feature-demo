"use client";

import { useMemo, useState } from "react";
import { ReviewActionType } from "@/lib/types";

const actions: { label: ReviewActionType; noteRequired: boolean; tone: string }[] = [
  {
    label: "Approve Identity",
    noteRequired: false,
    tone: "bg-emerald-600 hover:bg-emerald-700"
  },
  {
    label: "Reject Identity",
    noteRequired: true,
    tone: "bg-red-600 hover:bg-red-700"
  },
  {
    label: "Request Document Recapture",
    noteRequired: true,
    tone: "bg-amber-500 hover:bg-amber-600"
  },
  {
    label: "Escalate to Senior Analyst",
    noteRequired: false,
    tone: "bg-slate-900 hover:bg-slate-800"
  }
];

export function DecisionPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<ReviewActionType>("Reject Identity");
  const [notes, setNotes] = useState("");

  const currentAction = useMemo(
    () => actions.find((item) => item.label === selectedAction) ?? actions[0],
    [selectedAction]
  );

  const canSubmit = !currentAction.noteRequired || notes.trim().length > 0;

  return (
    <>
      <div className="rounded-[26px] border border-ink bg-ink p-5 text-white">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Reviewer Decision Workflow</p>
        <h3 className="mt-3 text-xl font-semibold">Decision Console</h3>
        <p className="mt-3 text-sm text-slate-300">
          Capture the analyst outcome with structured notes and action-specific policy requirements.
        </p>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="mt-6 w-full rounded-2xl bg-cyan px-4 py-3 text-sm font-semibold text-slate-950"
        >
          Open Decision Modal
        </button>
        <p className="mt-3 text-xs text-slate-400">
          Notes are enforced for rejection and recapture requests to support auditability.
        </p>
      </div>
      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
          <div className="w-full max-w-2xl rounded-[30px] border border-slate-800 bg-ink p-6 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Decision Modal</p>
                <h3 className="mt-2 text-2xl font-semibold">Submit reviewer action</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300"
              >
                Close
              </button>
            </div>
            <div className="mt-5 grid gap-3">
              {actions.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => setSelectedAction(action.label)}
                  className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    selectedAction === action.label
                      ? "border-cyan-400 bg-white/10 text-white"
                      : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {action.label}
                </button>
              ))}
            </div>
            <label className="mt-5 block">
              <span className="text-sm text-slate-300">
                Investigation notes {currentAction.noteRequired ? "(required)" : "(optional)"}
              </span>
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={5}
                placeholder="Document authenticity anomaly detected. Face mismatch below acceptance threshold."
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none ring-0"
              />
            </label>
            <button
              type="button"
              disabled={!canSubmit}
              className={`mt-5 w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${currentAction.tone}`}
            >
              Submit {selectedAction}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
