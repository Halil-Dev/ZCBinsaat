'use client';

import LegalPageView, { type LegalPageLocaleContent } from '@/components/LegalPageView';
import type { SupportedLanguages } from '@/data';
import type { PageDoc } from '@/types/sanity';

const FALLBACK_CONTENT: Record<SupportedLanguages, LegalPageLocaleContent> = {
  TR: {
    tag: 'YASAL',
    title: 'Çerez Politikası',
    subtitle: 'Web Sitemizde Kullanılan Çerezler ve Yerel Depolama Hakkında Bilgilendirme',
    p1: 'ZCB İnşaat & Mühendislik olarak, web sitemizi ziyaret eden tüm kullanıcılarımızın deneyimini iyileştirmek ve sitenin temel işlevlerini sağlamak amacıyla çerezler ve tarayıcı yerel depolama (localStorage) teknolojileri kullanmaktayız.',
    p2: "Sitemizde; çerez onay tercihinizi saklamak için 'zcb_cookie_consent' ve seçtiğiniz dil tercihini hatırlamak için 'zcb_lang' yerel depolama anahtarları kullanılmaktadır. Açık onay vermeniz halinde ziyaretçi istatistiklerini anonim olarak ölçümlemek amacıyla Google Analytics (analitik çerezleri) etkinleştirilir. Ayrıca iletişim bölümündeki harita gösterimi için Google Maps ve yazı tipleri için Google Fonts hizmetlerinden yararlanılmaktadır.",
    p3: "Çerez tercihlerinizi dilediğiniz zaman sayfa altındaki 'Çerez Tercihleri' bağlantısından veya tarayıcı ayarlarınız üzerinden güncelleyebilir, engelleyebilir ya da silebilirsiniz.",
  },
  EN: {
    tag: 'LEGAL',
    title: 'Cookie Policy',
    subtitle: 'Information About Cookies and Local Storage Used on Our Website',
    p1: 'As ZCB Construction & Engineering, we use cookies and browser localStorage technologies to improve user experience and ensure essential functionality on our website.',
    p2: "Our site uses 'zcb_cookie_consent' to remember your cookie preference and 'zcb_lang' to store your selected language. If you give explicit consent, Google Analytics (analytics cookies) is enabled to measure visitor statistics anonymously. Additionally, third-party Google Maps (for location display) and Google Fonts (for typography) are used.",
    p3: "You can update, block, or delete your cookie preferences anytime via the 'Cookie Preferences' link in the footer or through your browser settings.",
  },
  RU: {
    tag: 'ЮРИДИЧЕСКИЙ',
    title: 'Политика Использования Файлов Cookie',
    subtitle: 'Информация о файлах cookie и локальном хранилище, используемых на нашем сайте',
    p1: 'В компании ZCB Строительство & Инжиниринг мы используем файлы cookie и технологии локального хранилища браузера (localStorage) для улучшения взаимодействия с пользователями и обеспечения работы основных функций сайта.',
    p2: "На сайте используются ключи 'zcb_cookie_consent' (для сохранения выбора cookie) и 'zcb_lang' (для сохранения выбранного языка). При наличии вашего согласия для анонимного анализа статистики посещаемости активируется Google Analytics (аналитические файлы cookie). Кроме того, для отображения карты и шрифтов применяются сторонние сервисы Google Maps и Google Fonts.",
    p3: 'Вы можете в любое время изменить, заблокировать или удалить файлы cookie с помощью ссылки «Настройки Cookie» в нижней части страницы или в настройках браузера.',
  },
};

export default function CerezPolitikasiContent({ initialData }: { initialData?: PageDoc | null }) {
  return (
    <LegalPageView
      initialData={initialData}
      fallbackContent={FALLBACK_CONTENT}
    />
  );
}
