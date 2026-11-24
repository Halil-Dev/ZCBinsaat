import Link from 'next/link';

export default function NotFound() {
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
          404
        </span>
        <h1
          className="section-title text-white"
          style={{ fontSize: '3rem', marginBottom: '1.25rem' }}
        >
          Sayfa Bulunamadı
        </h1>
        <p
          className="text-light-muted"
          style={{ fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '2.5rem' }}
        >
          Aradığınız sayfa taşınmış, kaldırılmış veya adresi hatalı yazılmış olabilir.
        </p>
        <Link href="/" className="btn btn-primary btn-glow">
          Anasayfaya Dön
        </Link>
      </div>
    </section>
  );
}
