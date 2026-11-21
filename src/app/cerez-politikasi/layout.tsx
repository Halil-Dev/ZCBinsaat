import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Çerez Politikası | ZCB İnşaat & Mühendislik',
  description: 'ZCB İnşaat & Mühendislik web sitesinde kullanıcı deneyimini iyileştirmek için kullanılan çerezler hakkında bilgilendirme.',
};

export default function CerezPolitikasiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
