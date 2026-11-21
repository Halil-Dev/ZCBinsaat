import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KVKK Aydınlatma Metni | ZCB İnşaat & Mühendislik',
  description: '6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca kişisel verilerinizin işlenmesi ve korunması ilkeleri.',
};

export default function KvkkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
