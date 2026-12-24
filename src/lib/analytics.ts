const CONSENT_KEY = 'zcb_cookie_consent';

declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetOrEventName: string | Date,
      params?: Record<string, string | number | boolean | undefined>
    ) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === 'undefined') return;
  if (localStorage.getItem(CONSENT_KEY) !== 'accepted') return;
  if (typeof window.gtag !== 'function') return;

  window.gtag('event', eventName, params);
}
