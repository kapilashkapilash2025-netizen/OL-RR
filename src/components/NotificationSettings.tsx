"use client";

import { useState } from "react";
import type { Lang } from "@/types";
import { t } from "@/lib/i18n";
import {
  requestNotificationPermission,
  showNotification,
} from "@/services/notificationService";

interface Props {
  lang: Lang;
}

export default function NotificationSettings({ lang }: Props) {
  const [notifyOn, setNotifyOn] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const toggleNotify = async () => {
    if (notifyOn) {
      setNotifyOn(false);
      setMsg(null);
      return;
    }
    const outcome = await requestNotificationPermission();
    if (outcome === "granted") {
      setNotifyOn(true);
      setMsg(t(lang, "notifGranted"));
      showNotification("OLSync Nova", t(lang, "notifyRelease"));
    } else {
      setNotifyOn(true); // in-app fallback still works
      setMsg(t(lang, "notifDenied"));
    }
  };

  return (
    <section className="card" id="notify">
      <h2>{t(lang, "notifTitle")}</h2>

      <div className="notif-row">
        <span>{t(lang, "notifyRelease")}</span>
        <button className={`btn ${notifyOn ? "btn-primary" : ""}`} onClick={toggleNotify}>
          {notifyOn ? "ON" : "OFF"}
        </button>
      </div>
      <div className="notif-row">
        <span>{t(lang, "browserNotif")}</span>
        <span className="pill-future">Web Notification API</span>
      </div>
      <div className="notif-row">
        <span>{t(lang, "emailPlaceholder")}</span>
        <span className="pill-future">FUTURE</span>
      </div>
      <div className="notif-row">
        <span>{t(lang, "waSmsFuture")}</span>
        <span className="pill-future">FUTURE</span>
      </div>

      {msg && <div className="alert-inline">{msg}</div>}
    </section>
  );
}
