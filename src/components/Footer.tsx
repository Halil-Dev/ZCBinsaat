'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { siteData, SupportedLanguages } from '../data';

interface FooterProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  settings?: any;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Footer({ settings }: FooterProps) {
  const pathname = usePathname();
  const { setLanguage, t } = useLanguage();

  if (pathname?.startsWith('/zcb-admin-panel')) return null;

  const handleLangChange = (lang: SupportedLanguages) => {
    setLanguage(lang);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCookiePreferences = () => {
    window.dispatchEvent(new Event('zcb:open-cookie-consent'));
  };

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        
        {/* Upper footer grid */}
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link href="/" className="footer-logo" onClick={handleLogoClick}>
              ZCB <span className="logo-accent">{t('companyLogoText')}</span>
            </Link>
            <p>{t('footerDesc')}</p>
          </div>

          <div className="footer-links-col">
            <h4>{t('footerTitleCorp')}</h4>
            <ul>
              <li><Link href="/hakkimizda">{t('menuAbout')}</Link></li>
              <li><Link href="/vizyon-misyon">{t('footerLinkMission')}</Link></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>{t('footerTitleProj')}</h4>
            <ul>
              <li><Link href="/#catalog" onClick={(e) => handleSectionClick(e, 'catalog')}>{t('menuCatalog')}</Link></li>
              <li><Link href="/#gallery" onClick={(e) => handleSectionClick(e, 'gallery')}>{t('menuGallery')}</Link></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>{t('footerTitleLegal')}</h4>
            <ul>
              <li><Link href="/kvkk">{t('footerLinkKvkk')}</Link></li>
              <li><Link href="/cerez-politikasi">{t('footerLinkCookies')}</Link></li>
              <li><Link href="/kullanim-kosullari">{t('footerLinkTerms')}</Link></li>
              <li>
                <button
                  type="button"
                  onClick={handleOpenCookiePreferences}
                >
                  {t('cookiePreferencesBtn')}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Lower footer row */}
        <div className="footer-bottom">
          <p>{t('footerCopyright')}</p>
          
          <div className="footer-bottom-links">
            {siteData.languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => handleLangChange(lang)}
                style={{
                  marginRight: '1rem',
                  fontWeight: '700',
                  fontSize: '0.85rem',
                  color: 'inherit',
                }}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
