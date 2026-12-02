export const analyticsConsentKey = "accedo-analytics-consent";
export const analyticsConsentEvent = "accedo-analytics-consent-change";
export const openConsentSettingsEvent = "accedo-open-consent-settings";

export function getAnalyticsConsent() {
  try {
    return localStorage.getItem(analyticsConsentKey);
  } catch {
    return null;
  }
}

export function setAnalyticsConsent(value) {
  try {
    localStorage.setItem(analyticsConsentKey, value);
  } catch {
    // Without persistent storage, consent applies only until the page is reloaded.
  }
  window.dispatchEvent(new CustomEvent(analyticsConsentEvent, { detail: value }));
}
