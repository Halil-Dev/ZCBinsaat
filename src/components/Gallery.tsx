'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';
import { siteData, LanguageDictionary } from '../data';
import { urlFor } from '../sanity/lib/client';
import type { GalleryDoc } from '@/types/sanity';

type Category = 'all' | 'exterior' | 'interior' | 'social';

interface GalleryProps {
  items?: GalleryDoc[];
}

export default function Gallery({ items }: GalleryProps) {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<Category>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Map Sanity gallery items or fall back to static data
  const activeItems = useMemo(() => {
    return items && items.length > 0
      ? items.map((item, idx) => {
          let thumbUrl = '/assets/hero_1.png';
          let fullUrl = '/assets/hero_1.png';
          try {
            if (item.image) {
              thumbUrl = urlFor(item.image).width(900).quality(80).auto('format').url();
              fullUrl = urlFor(item.image).width(1600).quality(85).auto('format').url();
            }
          } catch {
            thumbUrl = '/assets/hero_1.png';
            fullUrl = '/assets/hero_1.png';
          }

          return {
            key: item._id || String(idx),
            image: thumbUrl,
            fullImage: fullUrl,
            category: item.category || 'exterior',
            translations: {
              TR: {
                title: item.titleTR || '',
                label:
                  item.category === 'interior'
                    ? 'İç Mekan'
                    : item.category === 'social'
                      ? 'Sosyal Alanlar'
                      : 'Dış Mimari',
              },
              EN: {
                title: item.titleEN || '',
                label:
                  item.category === 'interior'
                    ? 'Interior'
                    : item.category === 'social'
                      ? 'Social Areas'
                      : 'Exterior',
              },
              RU: {
                title: item.titleRU || '',
                label:
                  item.category === 'interior'
                    ? 'Интерьер'
                    : item.category === 'social'
                      ? 'Общественные зоны'
                      : 'Экстерьер',
              },
            },
          };
        })
      : siteData.galleryItems.map((item, idx) => ({
          ...item,
          key: `static-${idx}`,
          fullImage: item.image,
        }));
  }, [items]);

  // Filter gallery items
  const filteredItems = useMemo(
    () => activeItems.filter((item) => filter === 'all' || item.category === filter),
    [activeItems, filter]
  );

  const handleFilterChange = (cat: Category) => {
    setFilter(cat);
    setLightboxIndex(null);
  };

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null || filteredItems.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? filteredItems.length - 1 : prev - 1
    );
  }, [lightboxIndex, filteredItems.length]);

  const handleNext = useCallback(() => {
    if (lightboxIndex === null || filteredItems.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [lightboxIndex, filteredItems.length]);

  // Keyboard navigation and iOS-safe body scroll lock for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, handleNext, handlePrev]);

  const handleLightboxTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleLightboxTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || filteredItems.length <= 1) return;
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

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section id="gallery" className="sec-padding">
      <div className="container">
        {/* Section title */}
        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <span className="section-tag">{t('menuGallery')}</span>
          <h2 className="section-title">{t('menuGallery')}</h2>
        </div>

        {/* Filter Tabs */}
        <div className="gallery-filter-tabs">
          {(['all', 'exterior', 'interior', 'social'] as Category[]).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              aria-pressed={filter === cat}
              onClick={() => handleFilterChange(cat)}
            >
              {t(cat as keyof LanguageDictionary)}
            </button>
          ))}
        </div>

        {/* Gallery Grid Layout */}
        <div className="gallery-grid">
          {filteredItems.map((item, filteredIdx) => {
            const itemTrans = item.translations[language];
            return (
              <div
                key={item.key}
                className="gallery-item"
                role="button"
                tabIndex={0}
                aria-label={`${itemTrans.title || 'ZCB İnşaat Galeri'} - ${itemTrans.label}`}
                onClick={() => setLightboxIndex(filteredIdx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(filteredIdx);
                  }
                }}
              >
                <Image
                  src={item.image}
                  alt={itemTrans.title || 'ZCB İnşaat Galeri'}
                  width={900}
                  height={675}
                  sizes="(max-width: 768px) 100vw, (max-width: 992px) 50vw, 33vw"
                />

                {/* Visual hover card */}
                <div className="gallery-hover">
                  <span className="gallery-category">{itemTrans.label}</span>
                  <h4>{itemTrans.title}</h4>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && activeLightboxItem && (
        <div
          className="lightbox active"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.translations[language].title || t('menuGallery')}
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            className="lightbox-close"
            aria-label="Kapat"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(null);
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Navigation controls */}
          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-arrow lightbox-prev"
                aria-label="Önceki görsel"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <button
                type="button"
                className="lightbox-nav lightbox-arrow lightbox-next"
                aria-label="Sonraki görsel"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}

          {/* Center Contents */}
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleLightboxTouchStart}
            onTouchEnd={handleLightboxTouchEnd}
          >
            <Image
              src={activeLightboxItem.fullImage}
              alt={activeLightboxItem.translations[language].title || 'ZCB İnşaat Galeri'}
              width={1600}
              height={1066}
              sizes="90vw"
              style={{ maxWidth: '100%', maxHeight: '60dvh', width: 'auto', height: 'auto', objectFit: 'contain' }}
            />

            {/* Specs at the bottom */}
            <div className="lightbox-caption">
              <span className="lightbox-category">
                {t('lightboxCategory')}: {activeLightboxItem.translations[language].label}
              </span>
              <h3 className="lightbox-title">
                {activeLightboxItem.translations[language].title}
              </h3>
              <div className="lightbox-counter">
                {String(lightboxIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
              </div>
              {filteredItems.length > 1 && (
                <div className="lightbox-mobile-nav">
                  <button
                    type="button"
                    className="lightbox-mobile-btn"
                    aria-label="Önceki görsel"
                    onClick={handlePrev}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="lightbox-mobile-btn"
                    aria-label="Sonraki görsel"
                    onClick={handleNext}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
