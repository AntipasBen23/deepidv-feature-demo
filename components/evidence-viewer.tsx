"use client";

import Image from "next/image";
import { useState } from "react";
import { VerificationEvidence } from "@/lib/types";

export function EvidenceViewer({ evidence }: { evidence?: VerificationEvidence }) {
  const [zoomed, setZoomed] = useState<"document" | "selfie" | null>(null);

  if (!evidence) {
    return (
      <div className="rounded-[26px] border border-dashed border-line bg-slate-50 p-6 text-sm text-slate-500">
        Evidence preview is unavailable for this mocked case.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-2">
        <ImageCard
          title="Uploaded ID Document"
          src={evidence.documentImage}
          onZoom={() => setZoomed("document")}
        />
        <ImageCard
          title="Selfie Capture"
          src={evidence.selfieImage}
          onZoom={() => setZoomed("selfie")}
        />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-[26px] border border-line bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">OCR Fields</p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {Object.entries(evidence.ocrFields).map(([key, value]) => (
              <div key={key} className="rounded-2xl border border-white bg-white p-3">
                <dt className="text-xs uppercase tracking-[0.15em] text-slate-500">
                  {key.replace(/([A-Z])/g, " $1")}
                </dt>
                <dd className="mt-2 font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-[26px] border border-line bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Document Metadata</p>
          <dl className="mt-4 space-y-3">
            {Object.entries(evidence.documentMetadata).map(([key, value]) => (
              <div
                key={key}
                className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3 text-sm last:border-0 last:pb-0"
              >
                <dt className="text-slate-500">{key.replace(/([A-Z])/g, " $1")}</dt>
                <dd className="font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      {zoomed ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-6"
          onClick={() => setZoomed(null)}
        >
          <div className="relative h-[80vh] w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-slate-900">
            <Image
              src={zoomed === "document" ? evidence.documentImage : evidence.selfieImage}
              alt={zoomed}
              fill
              className="object-contain"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ImageCard({
  title,
  src,
  onZoom
}: {
  title: string;
  src: string;
  onZoom: () => void;
}) {
  return (
    <div className="rounded-[26px] border border-line bg-slate-50 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="font-medium text-ink">{title}</p>
        <button
          type="button"
          onClick={onZoom}
          className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-steel"
        >
          Zoom
        </button>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
        <Image src={src} alt={title} fill className="object-cover" />
      </div>
    </div>
  );
}
