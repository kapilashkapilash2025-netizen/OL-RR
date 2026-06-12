/** OLSync Nova — shared types */

export type ReleaseStatus = "NOT_RELEASED" | "RELEASED" | "UNKNOWN";
export type SourceType = "OFFICIAL" | "NEWS" | "DEMO";
export type VerificationLevel = "Official" | "News" | "Unverified";
export type Lang = "en" | "ta";
export type Theme = "dark" | "light";

export interface ReleaseStatusResult {
  status: ReleaseStatus;
  sourceType: SourceType;
  confidence: VerificationLevel;
  lastChecked: string; // ISO timestamp
  message: string;
  /** Optional human-readable expectation from news reports — never an official date */
  newsExpectation?: string;
  /** True when served from the server-side cache instead of a fresh check */
  cached: boolean;
}

export type Grade = "A" | "B" | "C" | "S" | "W" | "Absent";

export interface SubjectResult {
  key: string;
  label: string;
  labelTa: string;
  grade: Grade | "";
}

export interface CandidateInfo {
  name: string;
  indexNumber: string;
  school: string;
  district: string;
  year: string;
  examination: string;
  consent: boolean;
}

export interface GradeSummary {
  A: number;
  B: number;
  C: number;
  S: number;
  W: number;
  Absent: number;
}

export type OverallVerdict = "STRONG_PASS" | "PASS" | "RISK";

export interface AnalysisResult {
  summary: GradeSummary;
  verdict: OverallVerdict;
  verdictLabel: string;
  bestSubjects: string[];
  improveSubjects: string[];
  coreRisks: string[]; // Maths / English / Science flagged subjects
  feedback: string[];
}

export interface SourceCard {
  id: string;
  sourceType: "official" | "news" | "demo";
  name: string;
  nameTa: string;
  status: string;
  lastChecked: string;
  summary: string;
  summaryTa: string;
  link: string; // placeholder / citation field
  verification: VerificationLevel;
}
