'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { siteData, SupportedLanguages } from '../data';
import { trackEvent } from '@/lib/analytics';
import type { SiteSettings } from '@/types/sanity';

interface NavbarProps {
  settings?: SiteSettings | null;
}

export default function Navbar({ settings }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    let timer: ReturnType<typeof setTimeout> | undefined;
    if (window.location.hash) {
      timer = setTimeout(() => {
        window.history.replaceState(null, '', window.location.pathname);
      }, 800);
    }

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close language dropdown if clicked outside
  useEffect(() => {
    const clickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', clickOutside);
    return () => document.removeEventListener('mousedown', clickOutside);
  }, []);

  // Close menu or language dropdown on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (menuOpen) {
          setMenuOpen(false);
          document.body.classList.remove('menu-open');
        }
        if (langOpen) {
          setLangOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, langOpen]);

  // Ensure body class and html overflow are cleanly managed for iOS-safe scroll lock
  useEffect(() => {
    if (!menuOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, []);

  const handleLangChange = (lang: SupportedLanguages) => {
    setLanguage(lang);
    setLangOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add('menu-open');
      } else {
        document.body.classList.remove('menu-open');
      }
      return next;
    });
  };

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.classList.remove('menu-open');
  };

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    closeMenu();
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
    closeMenu();
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  if (pathname?.startsWith('/zcb-admin-panel')) return null;

  const phone = settings?.phone || siteData.contactInfo.phone;
  const phone2 = settings?.phone2 || siteData.contactInfo.phone2;
  const phoneRaw = settings?.phoneRaw || siteData.contactInfo.phoneRaw;
  const phoneRaw2 = settings?.phoneRaw2 || siteData.contactInfo.phoneRaw2;
  const email = settings?.email || siteData.contactInfo.email;
  const address = settings?.address || siteData.contactInfo.address;
  const instagram = settings?.instagram || siteData.contactInfo.socials.instagram;
  const facebook = settings?.facebook || siteData.contactInfo.socials.facebook;
  const linkedin = settings?.linkedin || siteData.contactInfo.socials.linkedin;
  const youtube = settings?.youtube || siteData.contactInfo.socials.youtube;

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <div className="header-container">
          <Link href="/" className="logo" onClick={handleLogoClick}>
            ZCB <span className="logo-accent">{t('companyLogoText')}</span>
          </Link>

          <div className="nav-actions">
            {/* Language Selector */}
            <div className={`lang-selector ${langOpen ? 'open' : ''}`} ref={langRef}>
              <button
                type="button"
                className="lang-btn"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-expanded={langOpen}
                aria-haspopup="true"
                aria-label="Dil seçimi"
              >
                <span>{language}</span>
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="lang-dropdown">
                {siteData.languages.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    className={language === lang ? 'active' : ''}
                    onClick={() => handleLangChange(lang)}
                  >
                    {lang === 'TR' ? 'Türkçe' : lang === 'EN' ? 'English' : 'Русский'}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu Trigger */}
            <button
              id="menuTrigger"
              type="button"
              className="menu-trigger"
              onClick={toggleMenu}
              aria-label={t('menuBtn')}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-menu"
            >
              <span className="menu-text">{t('menuBtn')}</span>
              <div className="hamburger">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      <div
        id="fullscreen-menu"
        className={`menu-overlay ${menuOpen ? 'active' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="menu-bg-accent"></div>
        <div className="menu-content">
          <nav className="overlay-nav" aria-label="Ana menü">
            <ul>
              <li>
                <Link href="/" className="menu-link" onClick={handleLogoClick}>
                  {t('menuHome')}
                </Link>
              </li>
              <li>
                <Link href="/hakkimizda" className="menu-link" onClick={closeMenu}>
                  {t('menuAbout')}
                </Link>
              </li>
              <li>
                <Link href="/#catalog" className="menu-link" onClick={(e) => handleSectionClick(e, 'catalog')}>
                  {t('menuCatalog')}
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="menu-link" onClick={(e) => handleSectionClick(e, 'gallery')}>
                  {t('menuGallery')}
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="menu-link" onClick={(e) => handleSectionClick(e, 'contact')}>
                  {t('menuContact')}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="menu-contact-info">
            <h3 className="logo">
              <Link href="/" onClick={handleLogoClick} style={{ color: 'inherit', textDecoration: 'none' }}>
                ZCB <span className="logo-accent">{t('companyLogoText')}</span>
              </Link>
            </h3>
            <p>
              <svg style={{ display: 'inline', marginRight: '8px', flexShrink: 0 }} width="16" height="16" fill="var(--color-accent)" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z" />
              </svg>
              <a
                href={`tel:${phoneRaw}`}
                style={{ color: 'inherit', textDecoration: 'none' }}
                onClick={() => trackEvent('contact_phone_click', { location: 'navbar', phone: phoneRaw })}
              >
                {phone}
              </a>
            </p>
            {phone2 && (
              <p>
                <svg style={{ display: 'inline', marginRight: '8px', flexShrink: 0 }} width="16" height="16" fill="var(--color-accent)" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z" />
                </svg>
                <a
                  href={`tel:${phoneRaw2 || phone2}`}
                  style={{ color: 'inherit', textDecoration: 'none' }}
                  onClick={() => trackEvent('contact_phone_click', { location: 'navbar', phone: phoneRaw2 || phone2 })}
                >
                  {phone2}
                </a>
              </p>
            )}
            <p>
              <svg style={{ display: 'inline', marginRight: '8px' }} width="16" height="16" fill="var(--color-accent)" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383-4.708 2.825L15 11.105V5.383zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741zM1 11.105l4.708-2.897L1 5.383v5.722z" />
              </svg>
              {email}
            </p>
            <p>
              <svg style={{ display: 'inline', marginRight: '8px', flexShrink: 0 }} width="16" height="16" fill="var(--color-accent)" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
              </svg>
              <span>{address}</span>
            </p>

            <div className="menu-socials">
              {instagram && instagram !== '#' && (
                <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
              )}
              {facebook && facebook !== '#' && (
                <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">FB</a>
              )}
              {linkedin && linkedin !== '#' && (
                <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LN</a>
              )}
              {youtube && youtube !== '#' && (
                <a href={youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">YT</a>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
