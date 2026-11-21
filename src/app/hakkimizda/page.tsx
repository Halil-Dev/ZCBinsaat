import { client } from '@/sanity/lib/client';
import HakkimizdaContent from './HakkimizdaContent';

export const revalidate = 0;

export default async function HakkimizdaPage() {
  let pageData = null;
  try {
    pageData = await client.fetch(`*[_type == "page" && slug.current == "hakkimizda"][0]`);
  } catch (err) {
    console.error("Failed to fetch hakkimizda page data from Sanity:", err);
  }

  return <HakkimizdaContent initialData={pageData} />;
}
