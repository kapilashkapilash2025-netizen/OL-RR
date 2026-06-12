"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang, ReleaseStatusResult } from "@/types";
import { t } from "@/lib/i18n";
import {
  checkReleaseStatus,
  startAutoMonitor,
  MIN_POLL_INTERVAL_MS,
} from "@/services/statusService";
import StatusCard from "./StatusCard";

interface Props {
  lang: Lang;
  status: ReleaseStatusResult | null;
  onStatus: (s: ReleaseStatusResult) => void;
  checking: boolean;
  setChecking: (b: boolean) => void;
}

export default function ReleaseMonitor({
  lang,
  status,
  onStatus,
  checking,
  setChecking,
}: Props) {
  const [monitoring, setMonitoring] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => () => stopRef.current?.(), []);

  const checkNow = async () => {
    setChecking(true);
    setError(null);
    try {
      onStatus(await checkReleaseStatus());
    } catch {
      setError(t(lang, "errorGeneric"));
    } finally {
      setChecking(false);
    }
  };

  const startMonitor = () => {
    if (monitoring) return;
    setMonitoring(true);
    stopRef.current = startAutoMonitor(
      (r) => onStatus(r),
      () => setError(t(lang, "errorGeneric")),
      MIN_POLL_INTERVAL_MS
    );
  };

  const stopMonitor = () => {
    stopRef.current?.();
    stopRef.current = null;
    setMonitoring(false);
  };

  return (
    <section className="card" id="monitor">
      <h2>{t(lang, "monitorTitle")}</h2>
      <p className="sub">{t(lang, "monitorSub")}</p>

      <div className="btn-row">
        <button className="btn btn-primary" onClick={checkNow} disabled={checking}>
          {checking ? t(lang, "checking") : t(lang, "checkStatus")}
        </button>
        <button className="btn" onClick={startMonitor} disabled={monitoring}>
          {t(lang, "autoMonitor")}
        </button>
        <button className="btn btn-danger" onClick={stopMonitor} disabled={!monitoring}>
          {t(lang, "stopMonitoring")}
        </button>
      </div>

      {monitoring && <div className="alert-inline">{t(lang, "monitoringOn")}</div>}
      {error && <div className="callout danger">{error}</div>}

      {checking && !status ? (
        <div className="status-grid">
          {[0, 1, 2, 3].map((i) => (
            <div className="status-tile" key={i}>
              <div className="skeleton" style={{ width: "60%" }} />
              <div className="skeleton" style={{ width: "80%", marginTop: 8 }} />
            </div>
          ))}
        </div>
      ) : status ? (
        <>
          <div className="status-grid">
            <StatusCard label={t(lang, "officialPortal")} value={status.status} />
            <StatusCard
              label={t(lang, "newsStatus")}
              value={status.newsExpectation ?? "—"}
            />
            <StatusCard label={t(lang, "confidence")} value={status.confidence} />
            <StatusCard
              label={t(lang, "lastChecked")}
              value={new Date(status.lastChecked).toLocaleString()}
            />
          </div>

          {status.status === "RELEASED" ? (
            <div className="callout ok">{t(lang, "releasedMsg")}</div>
          ) : (
            <div className="callout warn">
              {t(lang, "notReleasedMsg")}
              <br />
              <small>{t(lang, "newsExpectation")}</small>
              {status.cached && (
                <>
                  <br />
                  <small>{t(lang, "rateLimited")}</small>
                </>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="empty-state">{t(lang, "recheck")}</div>
      )}
    </section>
  );
}
