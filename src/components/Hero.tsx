'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';
import { siteData } from '../data';
import { urlFor } from '../sanity/lib/client';
import type { HeroSlideDoc } from '@/types/sanity';

interface HeroProps {
  slides?: HeroSlideDoc[];
}

export default function Hero({ slides }: HeroProps) {
  const { language, t, th } = useLanguage();

  // Prepare slides from Sanity or fall back to static data
  const activeSlides = useMemo(() => {
    return slides && slides.length > 0
      ? slides.map((slide, idx) => {
          let imageUrl = '/assets/hero_1.png';
          try {
            if (slide.image) {
              imageUrl = urlFor(slide.image).width(1920).quality(80).auto('format').url();
            }
          } catch {
            imageUrl = '/assets/hero_1.png';
          }

          const tag = slide[`tag${language}`] || slide.tagTR || '';
          const title = slide[`title${language}`] || slide.titleTR || '';
          const desc = slide[`desc${language}`] || slide.descTR || '';

          return {
            key: slide._id || String(idx),
            image: imageUrl,
            tag,
            title,
            desc,
            btnPrimaryLink: idx === 0 ? '#contact' : '#catalog',
            btnPrimaryText: idx === 0 ? t('menuContact') : t('menuCatalog'),
            btnOutlineLink: idx === 0 ? '#catalog' : '#gallery',
            btnOutlineText: idx === 0 ? t('menuCatalog') : t('menuGallery'),
          };
        })
      : siteData.heroSlides.map((slide, idx) => ({
          key: `static-${idx}`,
          image: slide.image,
          tag: th(slide.tagKey),
          title: th(slide.titleKey),
          desc: th(slide.descKey),
          btnPrimaryLink: idx === 0 ? '#contact' : '#catalog',
          btnPrimaryText: th(slide.btnPrimaryKey),
          btnOutlineLink: idx === 0 ? '#catalog' : '#gallery',
          btnOutlineText: th(slide.btnOutlineKey),
        }));
  }, [slides, language, t, th]);

  const [currentIndex, setCurrentIndex] = useState(0);

  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const duration = 6000;

  const startSlider = useCallback(() => {
    if (timerRef.current) cancelAnimationFrame(timerRef.current);
    if (activeSlides.length <= 1) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (progressBarRef.current) progressBarRef.current.style.width = '100%';
      return;
    }

    startTimeRef.current = performance.now();

    const updateProgress = () => {
      if (startTimeRef.current === null) return;
      const elapsed = performance.now() - startTimeRef.current;
      const pct = Math.min((elapsed / duration) * 100, 100);
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`;
      }

      if (elapsed < duration) {
        timerRef.current = requestAnimationFrame(updateProgress);
      } else {
        if (progressBarRef.current) {
          progressBarRef.current.style.width = '0%';
        }
        setCurrentIndex((prevIndex) => (prevIndex + 1) % activeSlides.length);
      }
    };

    timerRef.current = requestAnimationFrame(updateProgress);
  }, [activeSlides.length]);

  useEffect(() => {
    startSlider();
    return () => {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
    };
  }, [currentIndex, startSlider]);

  const handlePrev = () => {
    if (progressBarRef.current) progressBarRef.current.style.width = '0%';
    setCurrentIndex((prevIndex) => (prevIndex - 1 + activeSlides.length) % activeSlides.length);
  };

  const handleNext = () => {
    if (progressBarRef.current) progressBarRef.current.style.width = '0%';
    setCurrentIndex((prevIndex) => (prevIndex + 1) % activeSlides.length);
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const id = href.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.changedTouches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (!touchStartRef.current || activeSlides.length <= 1) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <section
      className="hero-section"
      style={{ touchAction: 'pan-y' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="slider-container">
        {activeSlides.map((slide, index) => (
          <div
            key={slide.key}
            className={`slide ${index === currentIndex ? 'active' : ''}`}
            aria-hidden={index !== currentIndex}
          >
            <div className="slide-bg">
              <Image
                src={slide.image}
                alt={slide.title || 'ZCB İnşaat & Mühendislik'}
                fill
                priority={index === 0}
                sizes="100vw"
                style={{ objectFit: 'cover', objectPosition: 'center' }}
              />
            </div>
            {/* Overlay background filter */}
            <div className="menu-bg-accent" style={{ opacity: 0.4, transform: 'none' }}></div>
            <div className="slide-content-wrapper">
              <div className="slide-content">
                <span className="slide-tag">{slide.tag}</span>
                {index === 0 ? (
                  <h1 className="slide-title">{slide.title}</h1>
                ) : (
                  <h2 className="slide-title">{slide.title}</h2>
                )}
                <p className="slide-desc">{slide.desc}</p>
                <div className="slide-actions">
                  <a
                    href={slide.btnPrimaryLink}
                    className="btn btn-primary btn-glow"
                    onClick={(e) => handleAnchorClick(e, slide.btnPrimaryLink)}
                  >
                    {slide.btnPrimaryText}
                  </a>
                  <a
                    href={slide.btnOutlineLink}
                    className="btn btn-outline"
                    onClick={(e) => handleAnchorClick(e, slide.btnOutlineLink)}
                  >
                    {slide.btnOutlineText}
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slider Controls */}
      {activeSlides.length > 1 && (
        <>
          <button
            type="button"
            className="slider-arrow prev-arrow"
            onClick={handlePrev}
            aria-label="Önceki slayt"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="slider-arrow next-arrow"
            onClick={handleNext}
            aria-label="Sonraki slayt"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </>
      )}

      {/* Hero Footer */}
      <div className="hero-footer">
        <div className="slider-progress-wrapper">
          <span className="slider-counter">
            {String(currentIndex + 1).padStart(2, '0')} / {String(activeSlides.length).padStart(2, '0')}
          </span>
          <div className="progress-bar-bg">
            <div ref={progressBarRef} className="progress-bar-fill" style={{ width: '0%' }}></div>
          </div>
        </div>

        <div className="scroll-cue">
          <span className="scroll-text">{t('scrollDown')}</span>
          <div className="scroll-line"></div>
        </div>

        <div className="floating-widgets">
          <a
            href="#contact"
            className="widget-btn virtual-tour-btn"
            onClick={(e) => handleAnchorClick(e, '#contact')}
          >
            <svg style={{ marginRight: '8px' }} width="20" height="20" fill="currentColor" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h9.586a1 1 0 0 1 .707.293l2.853 2.853A.5.5 0 0 0 16 13.793V2a1 1 0 0 0-1-1H2z" />
            </svg>
            <span>{t('menuContact')}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
