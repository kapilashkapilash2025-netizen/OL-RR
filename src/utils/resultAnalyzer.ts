import type {
  AnalysisResult,
  Grade,
  GradeSummary,
  OverallVerdict,
  SubjectResult,
} from "@/types";

const GRADE_RANK: Record<Grade, number> = {
  A: 5,
  B: 4,
  C: 3,
  S: 2,
  W: 1,
  Absent: 0,
};

const CORE_KEYS = new Set(["maths", "english", "science"]);

/**
 * Smart Result Analyzer.
 * Generic, student-friendly feedback only — no official university or A/L
 * eligibility claims are made.
 */
export function analyzeResults(subjects: SubjectResult[]): AnalysisResult {
  const graded = subjects.filter((s): s is SubjectResult & { grade: Grade } =>
    Boolean(s.grade)
  );

  const summary: GradeSummary = { A: 0, B: 0, C: 0, S: 0, W: 0, Absent: 0 };
  for (const s of graded) summary[s.grade] += 1;

  const coreRisks = graded
    .filter((s) => CORE_KEYS.has(s.key) && (s.grade === "W" || s.grade === "S"))
    .map((s) => s.label);

  const bestSubjects = graded
    .filter((s) => s.grade === "A")
    .map((s) => s.label);

  const improveSubjects = graded
    .filter((s) => GRADE_RANK[s.grade] <= GRADE_RANK.S)
    .map((s) => s.label);

  let verdict: OverallVerdict;
  if (summary.W > 0 || summary.Absent > 0 || coreRisks.length > 0) {
    verdict = "RISK";
  } else if (summary.A >= 6) {
    verdict = "STRONG_PASS";
  } else {
    verdict = "PASS";
  }

  const feedback: string[] = [];
  if (summary.A === 9) feedback.push("9A — Excellent");
  else if (summary.A >= 6) feedback.push("6A or above — Very strong");
  if (coreRisks.length > 0)
    feedback.push(`Core risk (Maths/English/Science): ${coreRisks.join(", ")}`);
  feedback.push(
    "Eligibility notes are generic guidance only — confirm with official sources."
  );

  return {
    summary,
    verdict,
    verdictLabel:
      verdict === "STRONG_PASS"
        ? "Strong Pass"
        : verdict === "PASS"
          ? "Pass"
          : "Risk",
    bestSubjects,
    improveSubjects,
    coreRisks,
    feedback,
  };
}
