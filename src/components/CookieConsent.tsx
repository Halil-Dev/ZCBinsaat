'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const CONSENT_KEY = 'zcb_cookie_consent';

export default function CookieConsent() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (!stored) {
      timer = setTimeout(() => setVisible(true), 900);
    }

    const handleOpenPreferences = () => {
      setVisible(true);
    };
    window.addEventListener('zcb:open-cookie-consent', handleOpenPreferences);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('zcb:open-cookie-consent', handleOpenPreferences);
    };
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    window.dispatchEvent(new CustomEvent('zcb:cookie-consent-updated', { detail: 'accepted' }));
    setVisible(false);
  };

  const handleRejectNonEssential = () => {
    localStorage.setItem(CONSENT_KEY, 'rejected');
    window.dispatchEvent(new CustomEvent('zcb:cookie-consent-updated', { detail: 'rejected' }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="zcb-cookie-overlay"
      role="dialog"
      aria-modal="false"
      aria-label="Çerez Ayarları"
    >
      <div className="zcb-cookie-header">
        <h3 className="zcb-cookie-title">
          {t('cookiePolicyLink')}
        </h3>
        <button
          type="button"
          className="zcb-cookie-close"
          onClick={handleRejectNonEssential}
          aria-label="Kapat"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <p className="zcb-cookie-desc">
        {t('cookieText')}{' '}
        <Link href="/cerez-politikasi" className="zcb-cookie-link">
          {t('cookiePolicyLink')}
        </Link>
      </p>

      <div className="zcb-cookie-actions">
        <button
          type="button"
          className="zcb-cookie-btn zcb-cookie-btn--primary"
          onClick={handleAcceptAll}
        >
          {t('cookieAcceptAll')}
        </button>
        <button
          type="button"
          className="zcb-cookie-btn zcb-cookie-btn--secondary"
          onClick={handleRejectNonEssential}
        >
          {t('cookieRejectNonEssential')}
        </button>
      </div>
    </div>
  );
}
