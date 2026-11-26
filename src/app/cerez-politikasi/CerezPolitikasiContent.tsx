'use client';

import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface CerezPolitikasiContentProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialData?: any;
}

export default function CerezPolitikasiContent({ initialData }: CerezPolitikasiContentProps) {
  const { language } = useLanguage();
  const pageData = initialData;

  const content = {
    TR: {
      tag: "YASAL",
      title: "Çerez Politikası",
      subtitle: "Web Sitemizde Kullanılan Çerezler ve Yerel Depolama Hakkında Bilgilendirme",
      p1: "ZCB İnşaat & Mühendislik olarak, web sitemizi ziyaret eden tüm kullanıcılarımızın deneyimini iyileştirmek ve sitenin temel işlevlerini sağlamak amacıyla çerezler ve tarayıcı yerel depolama (localStorage) teknolojileri kullanmaktayız.",
      p2: "Sitemizde; çerez onay tercihinizi saklamak için 'zcb_cookie_consent' ve seçtiğiniz dil tercihini hatırlamak için 'zcb_lang' yerel depolama anahtarları kullanılmaktadır. Açık onay vermeniz halinde ziyaretçi istatistiklerini anonim olarak ölçümlemek amacıyla Google Analytics (analitik çerezleri) etkinleştirilir. Ayrıca iletişim bölümündeki harita gösterimi için Google Maps ve yazı tipleri için Google Fonts hizmetlerinden yararlanılmaktadır.",
      p3: "Çerez tercihlerinizi dilediğiniz zaman sayfa altındaki 'Çerez Tercihleri' bağlantısından veya tarayıcı ayarlarınız üzerinden güncelleyebilir, engelleyebilir ya da silebilirsiniz."
    },
    EN: {
      tag: "LEGAL",
      title: "Cookie Policy",
      subtitle: "Information About Cookies and Local Storage Used on Our Website",
      p1: "As ZCB Construction & Engineering, we use cookies and browser localStorage technologies to improve user experience and ensure essential functionality on our website.",
      p2: "Our site uses 'zcb_cookie_consent' to remember your cookie preference and 'zcb_lang' to store your selected language. If you give explicit consent, Google Analytics (analytics cookies) is enabled to measure visitor statistics anonymously. Additionally, third-party Google Maps (for location display) and Google Fonts (for typography) are used.",
      p3: "You can update, block, or delete your cookie preferences anytime via the 'Cookie Preferences' link in the footer or through your browser settings."
    },
    RU: {
      tag: "ЮРИДИЧЕСКИЙ",
      title: "Политика Использования Файлов Cookie",
      subtitle: "Информация о файлах cookie и локальном хранилище, используемых на нашем сайте",
      p1: "В компании ZCB Строительство & Инжиниринг мы используем файлы cookie и технологии локального хранилища браузера (localStorage) для улучшения взаимодействия с пользователями и обеспечения работы основных функций сайта.",
      p2: "На сайте используются ключи 'zcb_cookie_consent' (для сохранения выбора cookie) и 'zcb_lang' (для сохранения выбранного языка). При наличии вашего согласия для анонимного анализа статистики посещаемости активируется Google Analytics (аналитические файлы cookie). Кроме того, для отображения карты и шрифтов применяются сторонние сервисы Google Maps и Google Fonts.",
      p3: "Вы можете в любое время изменить, заблокировать или удалить файлы cookie с помощью ссылки «Настройки Cookie» в нижней части страницы или в настройках браузера."
    }
  };

  const active = content[language] || content.TR;

  // Resolve values dynamically from Sanity if available, otherwise fall back to static
  const tag = pageData?.[`tag${language}`] || pageData?.tagTR || active.tag;
  const title = pageData?.[`title${language}`] || pageData?.titleTR || active.title;
  const subtitle = pageData?.[`subtitle${language}`] || pageData?.subtitleTR || active.subtitle;
  const p1 = pageData?.[`p1${language}`] || pageData?.p1TR || active.p1;
  const p2 = pageData?.[`p2${language}`] || pageData?.p2TR || active.p2;
  const p3 = pageData?.[`p3${language}`] || pageData?.p3TR || active.p3;

  return (
    <section className="sec-padding bg-dark text-white" style={{ minHeight: '85vh', paddingTop: '10rem' }}>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <span className="section-tag" style={{ color: 'var(--color-accent)' }}>{tag}</span>
        <h1 className="section-title text-white" style={{ fontSize: '3rem', marginTop: '1rem', marginBottom: '1.5rem' }}>
          {title}
        </h1>
        <h3 style={{ fontSize: '1.4rem', color: 'var(--color-accent)', marginBottom: '2.5rem', fontWeight: '500' }}>
          {subtitle}
        </h3>
        <div style={{ lineHeight: '1.9', fontSize: '1.1rem', color: '#a5a9b4', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {p1 && <p>{p1}</p>}
          {p2 && <p>{p2}</p>}
          {p3 && <p>{p3}</p>}
        </div>
      </div>
    </section>
  );
}
