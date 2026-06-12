"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  CandidateInfo,
  Lang,
  ReleaseStatusResult,
  SubjectResult,
  Theme,
} from "@/types";
import { t } from "@/lib/i18n";
import { analyzeResults } from "@/utils/resultAnalyzer";

import Hero from "@/components/Hero";
import ReleaseMonitor from "@/components/ReleaseMonitor";
import ResultForm, { DEFAULT_SUBJECTS } from "@/components/ResultForm";
import ResultAnalyzer from "@/components/ResultAnalyzer";
import PDFReportCard from "@/components/PDFReportCard";
import SourcePanel from "@/components/SourcePanel";
import NotificationSettings from "@/components/NotificationSettings";
import LanguageToggle from "@/components/LanguageToggle";
import ThemeToggle from "@/components/ThemeToggle";

const STORAGE_KEY = "olsync-nova-demo"; // local-only demo storage — never uploaded

const initialCandidate: CandidateInfo = {
  name: "",
  indexNumber: "",
  school: "",
  district: "",
  year: "2025",
  examination: "G.C.E. Ordinary Level",
  consent: false,
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [status, setStatus] = useState<ReleaseStatusResult | null>(null);
  const [checking, setChecking] = useState(false);
  const [candidate, setCandidate] = useState<CandidateInfo>(initialCandidate);
  const [subjects, setSubjects] = useState<SubjectResult[]>(DEFAULT_SUBJECTS);
  const [demoMode, setDemoMode] = useState(false);

  // Restore local-only demo data (privacy: stays on this device).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.lang) setLang(saved.lang);
        if (saved.theme) setTheme(saved.theme);
        if (saved.candidate) setCandidate(saved.candidate);
        if (saved.subjects) setSubjects(saved.subjects);
        if (saved.demoMode) setDemoMode(saved.demoMode);
      }
    } catch {
      /* corrupted local data — start fresh */
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ lang, theme, candidate, subjects, demoMode })
      );
    } catch {
      /* storage unavailable — non-fatal */
    }
  }, [lang, theme, candidate, subjects, demoMode]);

  const analysis = useMemo(() => {
    const anyGrade = subjects.some((s) => s.grade);
    return anyGrade ? analyzeResults(subjects) : null;
  }, [subjects]);

  return (
    <main className="container">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">OL</span>
          {t(lang, "appName")}
        </div>
        <div className="topbar-actions">
          <LanguageToggle lang={lang} onChange={setLang} />
          <ThemeToggle theme={theme} onChange={setTheme} />
        </div>
      </header>

      <Hero lang={lang} status={status} checking={checking} />

      <ReleaseMonitor
        lang={lang}
        status={status}
        onStatus={setStatus}
        checking={checking}
        setChecking={setChecking}
      />

      <ResultForm
        lang={lang}
        status={status}
        candidate={candidate}
        setCandidate={setCandidate}
        subjects={subjects}
        setSubjects={setSubjects}
        demoMode={demoMode}
        setDemoMode={setDemoMode}
      />

      <ResultAnalyzer lang={lang} analysis={analysis} />

      <PDFReportCard
        lang={lang}
        candidate={candidate}
        subjects={subjects}
        analysis={analysis}
      />

      <SourcePanel lang={lang} status={status} />

      <NotificationSettings lang={lang} />

      <section className="card">
        <h2>{t(lang, "privacyTitle")}</h2>
        <p className="privacy">{t(lang, "privacyBody")}</p>
      </section>

      <footer className="app-footer">
        <span>OLSync Nova · {t(lang, "tagline")}</span>
        <span>{t(lang, "verifyOfficial")} — Department of Examinations Sri Lanka</span>
      </footer>
    </main>
  );
}
