import { InvestigationNote } from "@/lib/types";
import { formatTimestamp } from "@/lib/utils";

export function NotesFeed({ notes }: { notes: InvestigationNote[] }) {
  return (
    <div className="space-y-3">
      {notes.map((note) => (
        <div key={`${note.author}-${note.timestamp}`} className="rounded-[24px] border border-line bg-slate-50 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="font-medium text-ink">{note.author}</p>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
              {formatTimestamp(note.timestamp)}
            </p>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-700">{note.comment}</p>
        </div>
      ))}
    </div>
  );
}
