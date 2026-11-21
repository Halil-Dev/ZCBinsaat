import { client } from '@/sanity/lib/client';
import CerezPolitikasiContent from './CerezPolitikasiContent';

export const revalidate = 0;

export default async function CerezPolitikasiPage() {
  let pageData = null;
  try {
    pageData = await client.fetch(`*[_type == "page" && slug.current == "cerez-politikasi"][0]`);
  } catch (err) {
    console.error("Failed to fetch cerez politikasi page data from Sanity:", err);
  }

  return <CerezPolitikasiContent initialData={pageData} />;
}
