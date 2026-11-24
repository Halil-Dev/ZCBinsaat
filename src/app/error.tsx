'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <section
      className="sec-padding bg-dark text-white"
      style={{
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '8rem',
      }}
    >
      <div className="container text-center" style={{ maxWidth: '640px' }}>
        <span className="section-tag" style={{ color: 'var(--color-accent)' }}>
          HATA
        </span>
        <h1
          className="section-title text-white"
          style={{ fontSize: '2.75rem', marginBottom: '1.25rem' }}
        >
          Beklenmeyen Bir Hata Oluştu
        </h1>
        <p
          className="text-light-muted"
          style={{ fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '2.5rem' }}
        >
          İşleminiz sırasında geçici bir sorun yaşandı. Lütfen sayfayı yenileyin veya anasayfaya dönün.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => reset()} className="btn btn-primary btn-glow">
            Tekrar Dene
          </button>
          <Link href="/" className="btn btn-outline">
            Anasayfaya Dön
          </Link>
        </div>
      </div>
    </section>
  );
}
