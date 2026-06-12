"use client";

import type { Lang, ReleaseStatusResult } from "@/types";
import { mockSources } from "@/data/mockSources";
import { t } from "@/lib/i18n";

interface Props {
  lang: Lang;
  status: ReleaseStatusResult | null;
}

export default function SourcePanel({ lang, status }: Props) {
  const lastChecked = status
    ? new Date(status.lastChecked).toLocaleString()
    : "—";

  return (
    <section className="card" id="sources">
      <h2>{t(lang, "sourcesTitle")}</h2>
      <p className="sub">{t(lang, "sourcesSub")}</p>

      <div className="source-grid">
        {mockSources.map((s) => (
          <article className={`source-card ${s.sourceType}`} key={s.id}>
            <span className={`tag ${s.sourceType}`}>{s.sourceType}</span>
            <h3>{lang === "ta" ? s.nameTa : s.name}</h3>
            <div className="meta">
              {t(lang, "statusLabel")}: {s.status} · {t(lang, "lastChecked")}: {lastChecked}
            </div>
            <p>{lang === "ta" ? s.summaryTa : s.summary}</p>
            <div className="cite">{s.link}</div>
            <div className="meta" style={{ marginTop: 8 }}>
              {t(lang, "confidence")}: {s.verification}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
