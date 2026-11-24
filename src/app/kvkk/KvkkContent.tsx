'use client';

import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface KvkkContentProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialData?: any;
}

export default function KvkkContent({ initialData }: KvkkContentProps) {
  const { language } = useLanguage();
  const pageData = initialData;

  const content = {
    TR: {
      tag: "YASAL",
      title: "KVKK Aydınlatma Metni",
      subtitle: "6698 Sayılı Kişisel Verilerin Korunması Kanunu",
      intro: "ZCB İnşaat & Mühendislik olarak kişisel verilerinizin güvenliği hususuna azami hassasiyet göstermekteyiz.",
      p1: "Bu bilinçle, şirketimiz ile ilişkili tüm şahıslara ait her türlü kişisel verilerin 6698 sayılı Kişisel Verilerin Korunması Kanunu'na ('KVKK') uygun olarak işlenmesine ve muhafaza edilmesine büyük önem vermekteyiz. İletişim ve bilgi istek formları aracılığıyla Ad-Soyad, Telefon Numarası, E-Posta Adresi ve Mesaj içeriği bilgileriniz toplanmaktadır.",
      p2: "Kişisel verileriniz; konut projelerimiz hakkında bilgi taleplerinizin yanıtlanması, teklif ve randevu süreçlerinin yürütülmesi ve açık rızanız bulunması halinde ticari elektronik ileti gönderilmesi amaçlarıyla KVKK m.5/2 (sözleşmenin kurulması/ifası, meşru menfaat) ve m.5/1 (açık rıza) hukuki sebeplerine dayanılarak işlenmektedir. Form kayıtları ile harita/yazı tipi hizmetleri kapsamında Google (Google Sheets, Google Maps, Google Fonts) altyapısı kullanılabilmekte olup, verileriniz yalnızca amaçla sınırlı olarak saklanmaktadır.",
      p3: "KVKK'nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme haklarına sahipsiniz. Başvurularınızı yazılı olarak şirket adresimize (Bayramoğlu, Fatih Sultan Mehmet Cd. No:142-1, 41700 Darıca/Kocaeli) veya elektronik posta yoluyla info@zcbinsaat.com adresine iletebilirsiniz."
    },
    EN: {
      tag: "LEGAL",
      title: "KVKK Clarification Text",
      subtitle: "Personal Data Protection Law No. 6698",
      intro: "As ZCB Construction & Engineering, we attach maximum sensitivity to the security of your personal data.",
      p1: "We place great importance on processing and preserving personal data in accordance with Law No. 6698 ('KVKK'). Through our contact and information request forms, we collect your Full Name, Phone Number, Email Address, and Message content.",
      p2: "Your personal data is processed under KVKK Art. 5/2 and Art. 5/1 for responding to your project inquiries, managing quotation/appointment processes, and sending commercial communications if you have given explicit consent. Google services (Google Sheets, Google Maps, Google Fonts) may be used for form storage, map display, and typography.",
      p3: "Under Art. 11 of KVKK, you have the right to request information, correction, or deletion of your personal data. You can submit your requests in writing to Bayramoğlu, Fatih Sultan Mehmet Cd. No:142-1, 41700 Darıca/Kocaeli or via email to info@zcbinsaat.com."
    },
    RU: {
      tag: "ЮРИДИЧЕСКИЙ",
      title: "Политика Конфиденциальности (KVKK)",
      subtitle: "Закон об охране персональных данных № 6698",
      intro: "ZCB Строительство & Инжиниринг с максимальной ответственностью относится к безопасности ваших персональных данных.",
      p1: "Мы уделяем особое внимание обработке и защите персональных данных в соответствии с Законом № 6698 (KVKK). Через формы обратной связи собираются ваше имя и фамилия, номер телефона, адрес электронной почты и текст сообщения.",
      p2: "Ваши данные обрабатываются на основании ст. 5/2 и ст. 5/1 KVKK для ответа на запросы о проектах, подготовки предложений и отправки коммерческих уведомлений (при наличии вашего согласия). Для обработки форм, отображения карт и шрифтов могут использоваться сервисы Google (Google Sheets, Google Maps, Google Fonts).",
      p3: "В соответствии со ст. 11 KVKK вы имеете право запросить информацию, исправление или удаление ваших данных. Запросы можно направить письменно по адресу Bayramoğlu, Fatih Sultan Mehmet Cd. No:142-1, 41700 Darıca/Kocaeli или по электронной почте info@zcbinsaat.com."
    }
  };

  const active = content[language] || content.TR;

  // Resolve values dynamically from Sanity if available, otherwise fall back to static
  const tag = pageData?.[`tag${language}`] || pageData?.tagTR || active.tag;
  const title = pageData?.[`title${language}`] || pageData?.titleTR || active.title;
  const subtitle = pageData?.[`subtitle${language}`] || pageData?.subtitleTR || active.subtitle;
  const intro = pageData?.[`intro${language}`] || pageData?.introTR || active.intro;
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
          {subtitle} {intro ? `— ${intro}` : ''}
        </h3>
        <div style={{ lineHeight: '1.9', fontSize: '1.1rem', color: '#a5a9b4', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {p1 && (
            <p style={{ fontWeight: '500', color: 'var(--color-white)', fontSize: '1.2rem' }}>
              {p1}
            </p>
          )}
          {p2 && <p>{p2}</p>}
          {p3 && <p>{p3}</p>}
        </div>
      </div>
    </section>
  );
}
