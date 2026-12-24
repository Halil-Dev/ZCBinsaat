import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";
import { ToastProvider } from "@/context/ToastContext";
import CookieConsentWrapper from "@/components/CookieConsentWrapper";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { getSiteSettings } from "@/sanity/lib/queries";
import { siteData } from "@/data";

const SITE_URL = "https://www.zcbinsaat.com";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: 'swap',
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: 'swap',
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#2e303b",
};

export const metadata: Metadata = {
  title: {
    default: "ZCB İnşaat & Mühendislik | Kocaeli Darıca Lüks Konut Projeleri",
    template: "%s | ZCB İnşaat & Mühendislik",
  },
  description:
    "Kocaeli Darıca'da estetik detaylar ve sarsılmaz mühendislik prensipleriyle yükselen modern, lüks konut projeleri ve satılık daireler.",
  keywords: [
    "Kocaeli satılık daire",
    "Darıca satılık daire",
    "Lüks konut projesi",
    "Kocaeli inşaat firmaları",
    "ZCB İnşaat",
    "ZCB Mühendislik",
  ],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "ZCB İnşaat & Mühendislik",
    title: "ZCB İnşaat & Mühendislik | Geleceğin Mimarisini İnşa Ediyoruz",
    description:
      "Deprem yönetmeliğine tam uyumlu, kaya zemin analizleri yapılmış lüks konut projeleri.",
    images: [
      {
        url: "/assets/about.png",
        width: 1200,
        height: 630,
        alt: "ZCB İnşaat & Mühendislik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZCB İnşaat & Mühendislik | Geleceğin Mimarisini İnşa Ediyoruz",
    description:
      "Kocaeli Darıca'da deprem yönetmeliğine tam uyumlu, modern ve lüks konut projeleri.",
    images: ["/assets/about.png"],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  const phone = settings?.phoneRaw || siteData.contactInfo.phoneRaw;
  const phone2 = settings?.phoneRaw2 || siteData.contactInfo.phoneRaw2;
  const email = settings?.email || siteData.contactInfo.email;
  const address = settings?.address || siteData.contactInfo.address;
  const sameAs = [
    settings?.instagram,
    settings?.facebook,
    settings?.linkedin,
    settings?.youtube,
  ].filter((url): url is string => Boolean(url && url !== "#"));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["RealEstateAgent", "Organization"],
        "@id": `${SITE_URL}/#organization`,
        name: "ZCB İnşaat & Mühendislik",
        url: SITE_URL,
        logo: `${SITE_URL}/favicon.png`,
        image: `${SITE_URL}/assets/about.png`,
        email,
        telephone: [phone, phone2].filter(Boolean),
        address: {
          "@type": "PostalAddress",
          streetAddress: address,
          addressLocality: "Darıca",
          addressRegion: "Kocaeli",
          postalCode: "41700",
          addressCountry: "TR",
        },
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "ZCB İnşaat & Mühendislik",
        inLanguage: "tr-TR",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  return (
    <html lang="tr" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className={`${outfit.variable} ${inter.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <ToastProvider>
            <Navbar settings={settings} />
            <main id="main-content" className="flex-grow">
              {children}
            </main>
            <Footer />
            <CookieConsentWrapper />
            <GoogleAnalytics />
          </ToastProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
