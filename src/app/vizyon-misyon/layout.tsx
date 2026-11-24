import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vizyon & Misyon | ZCB İnşaat & Mühendislik',
  description: 'Geleceğin mimarisini inşa etme vizyonumuz ve sarsılmaz mühendislik standartlarına dayalı misyonumuz.',
  alternates: { canonical: '/vizyon-misyon' },
  openGraph: {
    title: 'Vizyon & Misyon | ZCB İnşaat & Mühendislik',
    description: 'Geleceğin mimarisini inşa etme vizyonumuz ve sarsılmaz mühendislik standartlarına dayalı misyonumuz.',
    url: '/vizyon-misyon',
  },
};

export default function VizyonMisyonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
