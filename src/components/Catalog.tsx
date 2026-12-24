'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';
import { urlFor } from '../sanity/lib/client';
import { projectId, dataset } from '../sanity/env';
import { trackEvent } from '@/lib/analytics';
import type { CatalogDoc } from '@/types/sanity';

interface CatalogProps {
  catalogs?: CatalogDoc[];
}

export default function Catalog({ catalogs }: CatalogProps) {
  const { language, t } = useLanguage();

  const getField = (item: CatalogDoc, field: 'title' | 'description') => {
    const key = `${field}${language}` as keyof CatalogDoc;
    const fallback = `${field}TR` as keyof CatalogDoc;
    return (item[key] as string) || (item[fallback] as string) || '';
  };

  const getCoverUrl = (item: CatalogDoc) => {
    if (!item.coverImage) return '/assets/hero_1.png';
    try {
      return urlFor(item.coverImage).width(800).height(533).quality(80).auto('format').url();
    } catch {
      return '/assets/hero_1.png';
    }
  };

  const getPdfUrl = (item: CatalogDoc) => {
    if (!item.catalogFile?.asset) return null;
    if (item.catalogFile.asset.url) return item.catalogFile.asset.url;
    if (item.catalogFile.asset._ref) {
      const ref = item.catalogFile.asset._ref;
      const parts = ref.replace('file-', '').split('-');
      const ext = parts.pop();
      const id = parts.join('-');
      return `https://cdn.sanity.io/files/${projectId}/${dataset}/${id}.${ext}`;
    }
    return null;
  };

  const items = catalogs && catalogs.length > 0 ? catalogs : [];

  return (
    <section id="catalog" className="sec-padding bg-light">
      <div className="container">

        {/* Section Title */}
        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <span className="section-tag">{t('catalogTag')}</span>
          <h2 className="section-title">{t('catalogTitle')}</h2>
          <p className="section-subtitle">{t('catalogSubtitle')}</p>
        </div>

        {items.length > 0 ? (
          <div className="catalog-grid">
            {items.map((item) => {
              const title = getField(item, 'title');
              const description = getField(item, 'description');
              const coverUrl = getCoverUrl(item);
              const pdfUrl = getPdfUrl(item);

              return (
                <div key={item._id} className="catalog-card">
                  {/* Cover Image */}
                  <div className="catalog-card-image">
                    <Image
                      src={coverUrl}
                      alt={title || 'ZCB İnşaat Katalog'}
                      width={800}
                      height={533}
                      sizes="(max-width: 768px) 100vw, (max-width: 992px) 50vw, 33vw"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div className="catalog-card-overlay">
                      {pdfUrl && (
                        <a
                          href={pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="catalog-view-btn"
                          title={t('catalogViewPdf')}
                          aria-label={`${title} - ${t('catalogViewPdf')}`}
                          onClick={() => trackEvent('catalog_download', { catalog_title: title, action: 'view' })}
                        >
                          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="catalog-card-body">
                    <h3 className="catalog-card-title">{title}</h3>
                    {description && (
                      <p className="catalog-card-desc">{description}</p>
                    )}
                    {pdfUrl && (
                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="catalog-download-btn"
                        onClick={() => trackEvent('catalog_download', { catalog_title: title, action: 'download' })}
                      >
                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        {t('catalogDownloadPdf')}
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="catalog-empty-state">
            <div className="catalog-empty-icon">
              <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <p>
              {language === 'TR'
                ? 'Henüz katalog eklenmemiştir. Yakında burada olacak!'
                : language === 'EN'
                  ? 'No catalogs have been added yet. Coming soon!'
                  : 'Каталоги пока не добавлены. Скоро здесь будут!'}
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
