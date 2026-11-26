'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const CONSENT_KEY = 'zcb_cookie_consent';

export default function CookieConsent() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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

  if (!mounted || !visible) return null;

  return (
    <>
      <style>{`
        @keyframes cookieCardPop {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .zcb-cookie-overlay {
          position: fixed;
          bottom: 24px;
          left: 24px;
          z-index: 9999;
          width: calc(100% - 48px);
          max-width: 440px;
          background: #ffffff;
          color: #181824;
          border-radius: 22px;
          padding: 28px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.22), 0 0 0 1px rgba(0, 0, 0, 0.06);
          animation: cookieCardPop 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
          font-family: inherit;
        }
        .zcb-cookie-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }
        .zcb-cookie-title {
          font-size: 1.45rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #161622;
          margin: 0;
        }
        .zcb-cookie-close {
          background: transparent;
          border: none;
          color: #161622;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          transition: background 0.2s ease;
        }
        .zcb-cookie-close:hover {
          background: #f1f2f5;
        }
        .zcb-cookie-desc {
          font-size: 0.94rem;
          line-height: 1.55;
          color: #3a3d4a;
          margin: 0 0 24px 0;
        }
        .zcb-cookie-link {
          color: #161622;
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .zcb-cookie-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .zcb-cookie-btn {
          height: 48px;
          border-radius: 12px;
          font-size: 0.96rem;
          font-weight: 700;
          cursor: pointer;
          border: none;
          transition: transform 0.15s ease, opacity 0.2s ease, background 0.2s ease;
        }
        .zcb-cookie-btn:active {
          transform: scale(0.98);
        }
        .zcb-cookie-btn--primary {
          background: #161622;
          color: #ffffff;
        }
        .zcb-cookie-btn--primary:hover {
          background: #27273a;
        }
        .zcb-cookie-btn--secondary {
          background: #f2f3f6;
          color: #161622;
        }
        .zcb-cookie-btn--secondary:hover {
          background: #e6e8ed;
        }
        @media (max-width: 480px) {
          .zcb-cookie-overlay {
            bottom: 16px;
            left: 16px;
            width: calc(100% - 32px);
            padding: 22px;
          }
          .zcb-cookie-title {
            font-size: 1.25rem;
          }
        }
      `}</style>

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
    </>
  );
}