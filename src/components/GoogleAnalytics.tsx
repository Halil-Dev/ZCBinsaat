'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';

const CONSENT_KEY = 'zcb_cookie_consent';
const CONSENT_EVENT = 'zcb:cookie-consent-updated';

export default function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    const syncConsent = () => {
      const accepted = localStorage.getItem(CONSENT_KEY) === 'accepted';
      setHasConsent(accepted);
      if (gaId) {
        (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`] = !accepted;
      }
    };

    syncConsent();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === CONSENT_KEY) {
        syncConsent();
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(CONSENT_EVENT, syncConsent);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(CONSENT_EVENT, syncConsent);
    };
  }, [gaId]);

  if (!gaId || !hasConsent) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
