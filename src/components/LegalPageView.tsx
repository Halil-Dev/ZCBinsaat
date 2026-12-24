'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import type { SupportedLanguages } from '@/data';
import type { PageDoc } from '@/types/sanity';

export interface LegalPageLocaleContent {
  tag: string;
  title: string;
  subtitle: string;
  intro?: string;
  p1: string;
  p2: string;
  p3: string;
}

interface LegalPageViewProps {
  initialData?: PageDoc | null;
  fallbackContent: Record<SupportedLanguages, LegalPageLocaleContent>;
  emphasizeFirstParagraph?: boolean;
}

export default function LegalPageView({
  initialData,
  fallbackContent,
  emphasizeFirstParagraph = false,
}: LegalPageViewProps) {
  const { language } = useLanguage();
  const active = fallbackContent[language] || fallbackContent.TR;

  const tag = initialData?.[`tag${language}`] || initialData?.tagTR || active.tag;
  const title = initialData?.[`title${language}`] || initialData?.titleTR || active.title;
  const subtitle = initialData?.[`subtitle${language}`] || initialData?.subtitleTR || active.subtitle;
  const intro = initialData?.[`intro${language}`] || initialData?.introTR || active.intro;
  const p1 = initialData?.[`p1${language}`] || initialData?.p1TR || active.p1;
  const p2 = initialData?.[`p2${language}`] || initialData?.p2TR || active.p2;
  const p3 = initialData?.[`p3${language}`] || initialData?.p3TR || active.p3;

  return (
    <section className="sec-padding bg-dark text-white" style={{ minHeight: '85vh', paddingTop: '10rem' }}>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <span className="section-tag" style={{ color: 'var(--color-accent)' }}>{tag}</span>
        <h1 className="section-title text-white" style={{ fontSize: '3rem', marginTop: '1rem', marginBottom: '1.5rem' }}>
          {title}
        </h1>
        <h2 style={{ fontSize: '1.4rem', color: 'var(--color-accent)', marginBottom: '2.5rem', fontWeight: '500' }}>
          {subtitle}{intro ? ` — ${intro}` : ''}
        </h2>
        <div style={{ lineHeight: '1.9', fontSize: '1.1rem', color: '#a5a9b4', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {p1 && (
            <p style={emphasizeFirstParagraph ? { fontWeight: '500', color: 'var(--color-white)', fontSize: '1.2rem' } : undefined}>
              {p1}
            </p>
          )}
          {p2 && <p>{p2}</p>}
          {p3 && <p>{p3}</p>}
        </div>
      </div>
    </section>
  );
}
