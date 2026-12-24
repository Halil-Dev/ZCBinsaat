'use client';

import LegalPageView, { type LegalPageLocaleContent } from '@/components/LegalPageView';
import type { SupportedLanguages } from '@/data';
import type { PageDoc } from '@/types/sanity';

const FALLBACK_CONTENT: Record<SupportedLanguages, LegalPageLocaleContent> = {
  TR: {
    tag: 'YASAL',
    title: 'KVKK Aydınlatma Metni',
    subtitle: '6698 Sayılı Kişisel Verilerin Korunması Kanunu',
    intro: 'ZCB İnşaat & Mühendislik olarak kişisel verilerinizin güvenliği hususuna azami hassasiyet göstermekteyiz.',
    p1: "Bu bilinçle, şirketimiz ile ilişkili tüm şahıslara ait her türlü kişisel verilerin 6698 sayılı Kişisel Verilerin Korunması Kanunu'na ('KVKK') uygun olarak işlenmesine ve muhafaza edilmesine büyük önem vermekteyiz. İletişim ve bilgi istek formları aracılığıyla Ad-Soyad, Telefon Numarası, E-Posta Adresi ve Mesaj içeriği bilgileriniz toplanmaktadır.",
    p2: 'Kişisel verileriniz; konut projelerimiz hakkında bilgi taleplerinizin yanıtlanması, teklif ve randevu süreçlerinin yürütülmesi ve açık rızanız bulunması halinde ticari elektronik ileti gönderilmesi amaçlarıyla KVKK m.5/2 (sözleşmenin kurulması/ifası, meşru menfaat) ve m.5/1 (açık rıza) hukuki sebeplerine dayanılarak işlenmektedir. Form kayıtları ile harita/yazı tipi hizmetleri kapsamında Google (Google Sheets, Google Maps, Google Fonts) altyapısı kullanılabilmekte olup, verileriniz yalnızca amaçla sınırlı olarak saklanmaktadır.',
    p3: "KVKK'nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme haklarına sahipsiniz. Başvurularınızı yazılı olarak şirket adresimize (Bayramoğlu, Fatih Sultan Mehmet Cd. No:142-1, 41700 Darıca/Kocaeli) veya elektronik posta yoluyla info@zcbinsaat.com adresine iletebilirsiniz.",
  },
  EN: {
    tag: 'LEGAL',
    title: 'KVKK Clarification Text',
    subtitle: 'Personal Data Protection Law No. 6698',
    intro: 'As ZCB Construction & Engineering, we attach maximum sensitivity to the security of your personal data.',
    p1: "We place great importance on processing and preserving personal data in accordance with Law No. 6698 ('KVKK'). Through our contact and information request forms, we collect your Full Name, Phone Number, Email Address, and Message content.",
    p2: 'Your personal data is processed under KVKK Art. 5/2 and Art. 5/1 for responding to your project inquiries, managing quotation/appointment processes, and sending commercial communications if you have given explicit consent. Google services (Google Sheets, Google Maps, Google Fonts) may be used for form storage, map display, and typography.',
    p3: 'Under Art. 11 of KVKK, you have the right to request information, correction, or deletion of your personal data. You can submit your requests in writing to Bayramoğlu, Fatih Sultan Mehmet Cd. No:142-1, 41700 Darıca/Kocaeli or via email to info@zcbinsaat.com.',
  },
  RU: {
    tag: 'ЮРИДИЧЕСКИЙ',
    title: 'Политика Конфиденциальности (KVKK)',
    subtitle: 'Закон об охране персональных данных № 6698',
    intro: 'ZCB Строительство & Инжиниринг с максимальной ответственностью относится к безопасности ваших персональных данных.',
    p1: 'Мы уделяем особое внимание обработке и защите персональных данных в соответствии с Законом № 6698 (KVKK). Через формы обратной связи собираются ваше имя и фамилия, номер телефона, адрес электронной почты и текст сообщения.',
    p2: 'Ваши данные обрабатываются на основании ст. 5/2 и ст. 5/1 KVKK для ответа на запросы о проектах, подготовки предложений и отправки коммерческих уведомлений (при наличии вашего согласия). Для обработки форм, отображения карт и шрифтов могут использоваться сервисы Google (Google Sheets, Google Maps, Google Fonts).',
    p3: 'В соответствии со ст. 11 KVKK вы имеете право запросить информацию, исправление или удаление ваших данных. Запросы можно направить письменно по адресу Bayramoğlu, Fatih Sultan Mehmet Cd. No:142-1, 41700 Darıca/Kocaeli или по электронной почте info@zcbinsaat.com.',
  },
};

export default function KvkkContent({ initialData }: { initialData?: PageDoc | null }) {
  return (
    <LegalPageView
      initialData={initialData}
      fallbackContent={FALLBACK_CONTENT}
      emphasizeFirstParagraph
    />
  );
}
