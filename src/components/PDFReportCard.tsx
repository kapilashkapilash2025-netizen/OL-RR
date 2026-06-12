"use client";

import { useState } from "react";
import type { AnalysisResult, CandidateInfo, Lang, SubjectResult } from "@/types";
import { t } from "@/lib/i18n";
import { generateCandidatePDF, maskIndex } from "@/utils/pdfGenerator";

interface Props {
  lang: Lang;
  candidate: CandidateInfo;
  subjects: SubjectResult[];
  analysis: AnalysisResult | null;
}

export default function PDFReportCard({ lang, candidate, subjects, analysis }: Props) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const ready = Boolean(analysis && candidate.consent);

  const build = () => {
    if (!analysis) return null;
    return generateCandidatePDF(candidate, subjects, analysis);
  };

  const preview = () => {
    const doc = build();
    if (doc) setPreviewUrl(doc.output("datauristring"));
  };

  const download = () => {
    const doc = build();
    if (doc) {
      const safeIdx = maskIndex(candidate.indexNumber || "demo").replace(/\*/g, "x");
      doc.save(`OLSyncNova_Report_${safeIdx}.pdf`);
    }
  };

  return (
    <section className="card" id="pdf">
      <h2>{t(lang, "pdfTitle")}</h2>
      <p className="sub">{t(lang, "pdfNote")}</p>

      <div className="btn-row">
        <button className="btn" onClick={preview} disabled={!ready}>
          {t(lang, "previewPdf")}
        </button>
        <button className="btn btn-primary" onClick={preview} disabled={!ready}>
          {t(lang, "generatePdf")}
        </button>
        <button className="btn" onClick={download} disabled={!ready}>
          {t(lang, "downloadPdf")}
        </button>
      </div>

      {!ready && <div className="empty-state" style={{ marginTop: 16 }}>{t(lang, "empty")}</div>}

      {previewUrl && (
        <iframe className="pdf-frame" src={previewUrl} title="PDF preview" />
      )}
    </section>
  );
}
