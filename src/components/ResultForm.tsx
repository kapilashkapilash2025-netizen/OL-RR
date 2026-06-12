"use client";

import type {
  CandidateInfo,
  Grade,
  Lang,
  ReleaseStatusResult,
  SubjectResult,
} from "@/types";
import { t } from "@/lib/i18n";

const GRADES: Array<Grade> = ["A", "B", "C", "S", "W", "Absent"];

export const DEFAULT_SUBJECTS: SubjectResult[] = [
  { key: "religion", label: "Buddhism / Religion", labelTa: "பௌத்தம் / சமயம்", grade: "" },
  { key: "language", label: "Sinhala / Tamil Language", labelTa: "சிங்களம் / தமிழ் மொழி", grade: "" },
  { key: "english", label: "English", labelTa: "ஆங்கிலம்", grade: "" },
  { key: "maths", label: "Mathematics", labelTa: "கணிதம்", grade: "" },
  { key: "science", label: "Science", labelTa: "விஞ்ஞானம்", grade: "" },
  { key: "history", label: "History", labelTa: "வரலாறு", grade: "" },
  { key: "group1", label: "First Group Subject", labelTa: "முதலாம் தொகுதி பாடம்", grade: "" },
  { key: "group2", label: "Second Group Subject", labelTa: "இரண்டாம் தொகுதி பாடம்", grade: "" },
  { key: "group3", label: "Third Group Subject", labelTa: "மூன்றாம் தொகுதி பாடம்", grade: "" },
];

interface Props {
  lang: Lang;
  status: ReleaseStatusResult | null;
  candidate: CandidateInfo;
  setCandidate: (c: CandidateInfo) => void;
  subjects: SubjectResult[];
  setSubjects: (s: SubjectResult[]) => void;
  demoMode: boolean;
  setDemoMode: (b: boolean) => void;
}

export default function ResultForm({
  lang,
  status,
  candidate,
  setCandidate,
  subjects,
  setSubjects,
  demoMode,
  setDemoMode,
}: Props) {
  const released = status?.status === "RELEASED";
  const canCollect = released && candidate.consent;

  const upd = (k: keyof CandidateInfo, v: string | boolean) =>
    setCandidate({ ...candidate, [k]: v });

  const setGrade = (key: string, grade: Grade | "") =>
    setSubjects(subjects.map((s) => (s.key === key ? { ...s, grade } : s)));

  return (
    <section className="card" id="collect">
      <h2>{t(lang, "formTitle")}</h2>
      <p className="sub">
        {t(lang, "examination")}: G.C.E. Ordinary Level · {t(lang, "year")}: 2025
      </p>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">{t(lang, "candidateName")}</label>
          <input id="name" value={candidate.name} onChange={(e) => upd("name", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="index">{t(lang, "indexNumber")}</label>
          <input
            id="index"
            inputMode="numeric"
            value={candidate.indexNumber}
            onChange={(e) => upd("indexNumber", e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="school">{t(lang, "school")}</label>
          <input id="school" value={candidate.school} onChange={(e) => upd("school", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="district">{t(lang, "district")}</label>
          <input id="district" value={candidate.district} onChange={(e) => upd("district", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="year">{t(lang, "year")}</label>
          <input id="year" value={candidate.year} readOnly />
        </div>
        <div className="field">
          <label htmlFor="exam">{t(lang, "examination")}</label>
          <input id="exam" value={candidate.examination} readOnly />
        </div>
      </div>

      <label className="consent">
        <input
          type="checkbox"
          checked={candidate.consent}
          onChange={(e) => upd("consent", e.target.checked)}
        />
        <span>{t(lang, "consentLabel")}</span>
      </label>

      <div className="btn-row">
        <button className="btn btn-primary" disabled={!canCollect} title={!released ? t(lang, "collectDisabled") : undefined}>
          {t(lang, "collectResult")}
        </button>
        <button
          className="btn"
          disabled={!candidate.consent}
          onClick={() => setDemoMode(true)}
        >
          {t(lang, "manualDemo")}
        </button>
      </div>

      {!released && <div className="alert-inline">{t(lang, "collectDisabled")}</div>}

      {demoMode && (
        <div style={{ marginTop: 22 }}>
          <h2 style={{ fontSize: "1.05rem" }}>{t(lang, "subjectsTitle")}</h2>
          {subjects.map((s) => (
            <div className="subject-row" key={s.key}>
              <span>{lang === "ta" ? s.labelTa : s.label}</span>
              <div className="field">
                <select
                  aria-label={`${s.label} ${t(lang, "grade")}`}
                  value={s.grade}
                  onChange={(e) => setGrade(s.key, e.target.value as Grade | "")}
                >
                  <option value="">{t(lang, "grade")}…</option>
                  {GRADES.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
