import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/zcb-admin-panel', '/zcb-admin-panel/'],
      },
    ],
    sitemap: 'https://www.zcbinsaat.com/sitemap.xml',
  };
}
