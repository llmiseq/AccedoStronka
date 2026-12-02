import { useEffect } from "react";
import { analyticsConsentEvent, getAnalyticsConsent } from "../analyticsConsent";

const measurementId = "G-VLXNFW5B17";

function startAnalytics() {
  if (window.__accedoAnalyticsStarted) return;
  window.__accedoAnalyticsStarted = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("consent", "default", { analytics_storage: "granted" });
  window.gtag("config", measurementId, { send_page_view: true });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.dataset.accedoAnalytics = "true";
  document.head.appendChild(script);
}

function stopAnalytics() {
  if (window.gtag) {
    window.gtag("consent", "update", { analytics_storage: "denied" });
  }
}

export default function GoogleAnalytics() {
  useEffect(() => {
    const applyConsent = (event) => {
      const consent = event?.detail || getAnalyticsConsent();
      if (consent === "granted") startAnalytics();
      else stopAnalytics();
    };

    applyConsent();
    window.addEventListener(analyticsConsentEvent, applyConsent);
    return () => window.removeEventListener(analyticsConsentEvent, applyConsent);
  }, []);

  return null;
}
