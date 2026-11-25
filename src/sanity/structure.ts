import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('ZCB İçerik Yönetimi')
    .items([
      // Site Genel Ayarlarını Singleton (Tekil) yapıyoruz
      S.listItem()
        .title('Site Genel Ayarları')
        .id('settings')
        .child(
          S.document()
            .schemaType('settings')
            .documentId('settings')
            .title('Site Genel Ayarları')
        ),
      S.divider(),
      S.documentTypeListItem('hero').title('Hero Slaytları'),
      S.documentTypeListItem('gallery').title('Galeri Fotoğrafları'),
      S.documentTypeListItem('about').title('Hakkımızda Bölümü'),
      S.listItem()
        .title('Kurumsal & Yasal Sayfalar')
        .id('corporate-legal-pages')
        .child(
          S.list()
            .title('Kurumsal & Yasal Sayfalar')
            .items([
              S.listItem()
                .title('Hakkımızda Sayfası')
                .id('page-hakkimizda')
                .child(
                  S.document()
                    .schemaType('page')
                    .documentId('page-hakkimizda')
                    .title('Hakkımızda Sayfası')
                ),
              S.listItem()
                .title('KVKK Aydınlatma Metni')
                .id('page-kvkk')
                .child(
                  S.document()
                    .schemaType('page')
                    .documentId('page-kvkk')
                    .title('KVKK Aydınlatma Metni')
                ),
              S.listItem()
                .title('Çerez Politikası')
                .id('page-cerez-politikasi')
                .child(
                  S.document()
                    .schemaType('page')
                    .documentId('page-cerez-politikasi')
                    .title('Çerez Politikası')
                ),
              S.listItem()
                .title('Kullanım Koşulları')
                .id('page-kullanim-kosullari')
                .child(
                  S.document()
                    .schemaType('page')
                    .documentId('page-kullanim-kosullari')
                    .title('Kullanım Koşulları')
                ),
            ])
        ),
      S.documentTypeListItem('visionMission').title('Vizyon & Misyon Sayfası'),
      S.documentTypeListItem('catalog').title('Kataloglar'),
    ])
