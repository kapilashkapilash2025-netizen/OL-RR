"use client";

import type { AnalysisResult, Lang } from "@/types";
import { t } from "@/lib/i18n";

interface Props {
  lang: Lang;
  analysis: AnalysisResult | null;
}

export default function ResultAnalyzer({ lang, analysis }: Props) {
  return (
    <section className="card" id="analyzer">
      <h2>{t(lang, "analyzerTitle")}</h2>
      <p className="sub">{t(lang, "feedbackGeneric")}</p>

      {!analysis ? (
        <div className="empty-state">{t(lang, "empty")}</div>
      ) : (
        <>
          <span className={`verdict ${analysis.verdict}`}>
            {analysis.verdict === "STRONG_PASS"
              ? t(lang, "verdictStrong")
              : analysis.verdict === "PASS"
                ? t(lang, "verdictPass")
                : t(lang, "verdictRisk")}
          </span>

          <div className="summary-chips">
            {(["A", "B", "C", "S", "W", "Absent"] as const).map((g) => (
              <span className="chip" key={g}>
                {g}: {analysis.summary[g]}
              </span>
            ))}
          </div>

          <p className="list-line">
            <span className="k">{t(lang, "bestSubjects")}: </span>
            {analysis.bestSubjects.length ? analysis.bestSubjects.join(", ") : "—"}
          </p>
          <p className="list-line">
            <span className="k">{t(lang, "improveSubjects")}: </span>
            {analysis.improveSubjects.length ? analysis.improveSubjects.join(", ") : "—"}
          </p>
          {analysis.coreRisks.length > 0 && (
            <div className="callout danger">{t(lang, "feedbackCoreRisk")}</div>
          )}
          {analysis.summary.A === 9 && (
            <div className="callout ok">{t(lang, "feedback9A")}</div>
          )}
          {analysis.summary.A >= 6 && analysis.summary.A < 9 && (
            <div className="callout ok">{t(lang, "feedback6A")}</div>
          )}
        </>
      )}
    </section>
  );
}
