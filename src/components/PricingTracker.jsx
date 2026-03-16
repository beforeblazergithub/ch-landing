"use client";
import { useEffect, useState } from "react";

function getCookie(name) {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return m ? decodeURIComponent(m[2]) : null;
}

function setCookie(name, value, days = 365) {
  if (typeof document === "undefined") return;
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  document.cookie = `${name}=${encodeURIComponent(
    value
  )}; expires=${d.toUTCString()}; path=/; SameSite=Lax${secure}`;
}

function uuid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export default function PricingTracker({ path = "/pricing" }) {
  const [uid, setUid] = useState(null);

  // Initialize UID only in the browser
  useEffect(() => {
    let id = getCookie("aid");
    if (!id) {
      id = uuid();
      setCookie("aid", id);
    }
    setUid(id);
  }, []);

  // Fire pageview when we have a UID
  useEffect(() => {
    if (!uid) return;
    const referrer = typeof document !== "undefined" ? document.referrer || "" : "";
    const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";

    fetch("https://server.canvashack.com/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "pageview", path, uid, referrer, ua }),
      keepalive: true,
    }).catch(() => {});
  }, [uid, path]);

  return null;
}