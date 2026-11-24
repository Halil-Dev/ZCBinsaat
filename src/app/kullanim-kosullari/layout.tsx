import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kullanım Koşulları | ZCB İnşaat & Mühendislik',
  description: 'ZCB İnşaat & Mühendislik web sitesi ve dijital hizmetlerinin kullanımına dair yasal şartlar ve kurallar.',
  alternates: { canonical: '/kullanim-kosullari' },
  openGraph: {
    title: 'Kullanım Koşulları | ZCB İnşaat & Mühendislik',
    description: 'ZCB İnşaat & Mühendislik web sitesi ve dijital hizmetlerinin kullanımına dair yasal şartlar ve kurallar.',
    url: '/kullanim-kosullari',
  },
};

export default function KullanimKosullariLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
