"use client";
import "./Pricing.css";
import Link from "next/link";
import { useEffect, useState, useCallback, useRef } from "react";
import PricingTracker from "./PricingTracker";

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

export default function Pricing() {
  const [uid, setUid] = useState("");
  const [mounted, setMounted] = useState(false);
  const [saleEndsOn, setSaleEndsOn] = useState(""); // filled after mount only
  const locking = useRef(false);

  useEffect(() => {
    setMounted(true);

    // ensure UID only in browser
    let id = getCookie("aid");
    if (!id) {
      id = uuid();
      setCookie("aid", id);
    }
    setUid(id);

    // compute date only on client to avoid SSR mismatch
    const now = Date.now();
    const dt = new Date(now + 3 * 24 * 60 * 60 * 1000);
    setSaleEndsOn(
      dt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    );
  }, []);

  const go = useCallback(
    (baseUrl, plan) => (e) => {
      e.preventDefault();
      if (locking.current) return;
      locking.current = true;

      const btn = e.currentTarget;
      btn.classList.add("loading");

      // track click
      try {
        fetch("https://server.canvashack.com/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "click",
            path: "/pricing",
            label: `buy-${plan}`,
            plan,
            uid,
          }),
          keepalive: true,
        }).catch(() => { });
      } catch (_) { }

      // build redirect URL
      try {
        const url = new URL(baseUrl);
        if (uid) url.searchParams.set("uid", uid);

        try {
          const deviceId = localStorage.getItem("deviceId") || "";
          if (deviceId) url.searchParams.set("deviceId", deviceId);
        } catch (_) { }

        url.searchParams.set("plan", plan);
        url.searchParams.set("src", "site");
        url.searchParams.set(
          "path",
          typeof window !== "undefined" ? window.location.pathname : "/"
        );

        try {
          const currentQs = new URLSearchParams(window.location.search);
          const noExt = currentQs.get("noExtension");
          if (noExt) url.searchParams.set("noExtension", noExt);

          currentQs.forEach((v, k) => {
            if (k.toLowerCase().startsWith("utm_")) {
              url.searchParams.set(k, v);
            }
          });
        } catch (_) { }

        
        /*const href = typeof url === "string" ? url : url.toString();

        // Try new tab first (safer with noopener)
        const newWin = window.open(href, "_blank");
        if (newWin && !newWin.closed) {
          newWin.opener = null;
          return;
        }*/

        window.location.assign(url.toString());
      } finally {
        setTimeout(() => {
          locking.current = false;
          btn.classList.remove("loading");
        }, 5000);
      }
    },
    [uid]
  );

  return (
    <section className="pricing" id="pricing">
      <PricingTracker path="/pricing" />

      <h1 className="pricing-title">Pricing</h1>

      {/* Render a static string on first paint to keep SSR/CSR identical; swap in date after mount */}
      <p className="launch-offer">
        Special Offer:{" "}
        <span>{mounted && saleEndsOn ? `25% OFF until ${saleEndsOn}` : "25% OFF"}</span>
      </p>

      <div className="pricing-grid">
        {/* Monthly */}
        <div className="card-pricing popular">
          <div className="badge">Most Popular</div>
          <h2 className="plan">Monthly</h2>
          <p className="price">
            <span className="amount">$14.99</span>
            <span className="per">/ month</span>
          </p>
          {/* Static href so SSR === CSR; we override onClick */}
          <Link
            href="https://server.canvashack.com/purchase/monthly"
            prefetch={false}
            className="btn primary"
            onClick={go("https://server.canvashack.com/purchase/monthly", "monthly")}
            data-ttq="purchase"
            data-plan="monthly"
            data-amount="14.99"
            data-currency="usd"
            data-product-id="plan_monthly"
          >
            Buy Now 🙌
          </Link>
          <ul className="features">
            <li><i className="fa-solid fa-check"></i>Turn invisible during all tests</li>
            <li><i className="fa-solid fa-check"></i>Save correct answers in quizzes</li>
            <li><i className="fa-solid fa-check"></i>Prevent detection of tab-switching</li>
            <li><i className="fa-solid fa-check"></i>100% Always Working Guarantee</li>
            <li><i className="fa-solid fa-check"></i>24/7 customer support</li>
          </ul>
        </div>

        {/* Lifetime */}
        <div className="card-pricing">
          <h2 className="plan">Lifetime</h2>
          <p className="price">
            <span className="amount">$84.99</span>
            <span className="per">/ one-time</span>
          </p>
          <Link
            href="https://server.canvashack.com/purchase/one-time"
            prefetch={false}
            className="btn"
            onClick={go("https://server.canvashack.com/purchase/one-time", "lifetime")}
            data-ttq="purchase"
            data-plan="lifetime"
            data-amount="84.99"
            data-currency="usd"
            data-product-id="plan_lifetime"
          >
            Buy Now 🙌
          </Link>
          <ul className="features">
            <li><i className="fa-solid fa-check"></i>Turn invisible during all tests</li>
            <li><i className="fa-solid fa-check"></i>Save correct answers in quizzes</li>
            <li><i className="fa-solid fa-check"></i>Prevent detection of tab-switching</li>
            <li><i className="fa-solid fa-check"></i>100% Always Working Guarantee</li>
            <li><i className="fa-solid fa-check"></i>Lifetime unlimited access</li>
            <li><i className="fa-solid fa-check"></i>Free updates forever</li>
            <li><i className="fa-solid fa-check"></i>24/7 customer support</li>
          </ul>
        </div>
      </div>

      <h5 className="secure-payment">
        <i className="fa-solid fa-lock"></i>
        Secure Payment with <Link href="https://stripe.com" target="_blank">Stripe</Link> | Cancel Anytime
      </h5>
    </section>
  );
}