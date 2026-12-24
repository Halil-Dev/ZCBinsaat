'use client';

import LegalPageView, { type LegalPageLocaleContent } from '@/components/LegalPageView';
import type { SupportedLanguages } from '@/data';
import type { PageDoc } from '@/types/sanity';

const FALLBACK_CONTENT: Record<SupportedLanguages, LegalPageLocaleContent> = {
  TR: {
    tag: 'YASAL',
    title: 'Kullanım Koşulları',
    subtitle: 'Web Sitesi Kullanım ve Hizmet Şartları',
    p1: 'Bu web sitesini ziyaret ederek veya sitede sunulan hizmetleri kullanarak, bu belgede belirtilen tüm şart ve koşulları kabul etmiş sayılırsınız.',
    p2: 'ZCB İnşaat & Mühendislik, web sitesinde yer alan tüm görsel, metinsel ve teknik içeriklerin fikri mülkiyet haklarına sahiptir. Bu içeriklerin izinsiz kopyalanması, dağıtılması ve ticari amaçlarla kullanılması yasaktır.',
    p3: 'Şirketimiz, web sitesinde sunulan bilgilerin doğruluğu ve güncelliği için azami çaba göstermekle birlikte; sitede yer alan bilgilerin doğruluğu konusunda hiçbir garanti vermez. Fiyatlar, projeler ve stok durumları satış ofislerimizden teyit edilmelidir.',
  },
  EN: {
    tag: 'LEGAL',
    title: 'Terms of Use',
    subtitle: 'Website Terms of Use and Service',
    p1: 'By visiting this website or using the services provided on the site, you are deemed to have accepted all terms and conditions set forth in this document.',
    p2: 'ZCB Construction & Engineering holds the intellectual property rights to all visual, textual, and technical contents on the website. Unauthorized copying, distribution, and commercial use of these contents are prohibited.',
    p3: 'Although our company makes maximum efforts to keep the information on the website accurate and up-to-date, it does not guarantee its accuracy. Prices, projects, and availability statuses must be confirmed with our sales offices.',
  },
  RU: {
    tag: 'ЮРИДИЧЕСКИЙ',
    title: 'Условия Использования',
    subtitle: 'Правила использования веб-сайта и условия обслуживания',
    p1: 'Посещая данный веб-сайт или пользуясь предоставляемыми на нем услугами, вы подтверждаете свое согласие со всеми правилами и условиями, изложенными в данном документе.',
    p2: 'ZCB Строительство & Инжиниринг обладает правами интеллектуальной собственности на все визуальные, текстовые и технические материалы, представленные на веб-сайте. Несанкционированное копирование, распространение и использование этих материалов в коммерческих целях запрещено.',
    p3: 'Наша компания прилагает максимум усилий для обеспечения точности и актуальности информации на сайте, однако не гарантирует ее абсолютную точность. Цены, проекты и состояние запасов должны быть подтверждены в наших офисах продаж.',
  },
};

export default function KullanimKosullariContent({ initialData }: { initialData?: PageDoc | null }) {
  return (
    <LegalPageView
      initialData={initialData}
      fallbackContent={FALLBACK_CONTENT}
    />
  );
}
