import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hakkımızda | ZCB İnşaat & Mühendislik',
  description: "ZCB İnşaat & Mühendislik'in modern şehircilik anlayışı, köklü mühendislik tecrübesi ve kurumsal vizyonu.",
  alternates: { canonical: '/hakkimizda' },
  openGraph: {
    title: 'Hakkımızda | ZCB İnşaat & Mühendislik',
    description: "ZCB İnşaat & Mühendislik'in modern şehircilik anlayışı, köklü mühendislik tecrübesi ve kurumsal vizyonu.",
    url: '/hakkimizda',
  },
};

export default function HakkimizdaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
