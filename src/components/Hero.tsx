"use client";

import type { Lang, ReleaseStatusResult } from "@/types";
import { t } from "@/lib/i18n";

interface Props {
  lang: Lang;
  status: ReleaseStatusResult | null;
  checking: boolean;
}

export default function Hero({ lang, status, checking }: Props) {
  const badgeKey =
    status?.status === "RELEASED"
      ? "statusBadgeReleased"
      : status?.status === "UNKNOWN"
        ? "statusBadgeUnknown"
        : "statusBadgeNotReleased";
  const dotClass =
    status?.status === "RELEASED" ? "dot-ok" : status ? "dot-warn" : "dot-dim";

  return (
    <section className="hero">
      <div>
        <h1>{t(lang, "appName")}</h1>
        <p className="tagline">{t(lang, "tagline")}</p>
        <p className="tagline" style={{ fontSize: "0.9rem" }}>
          {t(lang, "heroNote")}
        </p>
        <div className="badge-row">
          <span className="badge">
            <span className={`dot ${dotClass}`} /> {t(lang, badgeKey)}
          </span>
          <span className="badge mono">
            {t(lang, "lastChecked")}:{" "}
            {status
              ? new Date(status.lastChecked).toLocaleTimeString()
              : "—"}
          </span>
          <span className="badge mono">{t(lang, "sourceLine")}</span>
        </div>
      </div>

      <div className="scanner" role="img" aria-label="Release status scanner">
        <div className="sweep" aria-hidden />
        <div className="core">
          <strong>
            {checking
              ? t(lang, "checking")
              : status?.status === "RELEASED"
                ? t(lang, "statusBadgeReleased")
                : t(lang, "notYetReleased")}
          </strong>
          {status?.sourceType === "DEMO" ? "DEMO MONITOR" : status?.sourceType ?? "STANDBY"}
        </div>
      </div>
    </section>
  );
}
