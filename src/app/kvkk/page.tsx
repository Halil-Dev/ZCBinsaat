import { client } from '@/sanity/lib/client';
import KvkkContent from './KvkkContent';

export const revalidate = 0;

export default async function KvkkPage() {
  let pageData = null;
  try {
    pageData = await client.fetch(`*[_type == "page" && slug.current == "kvkk"][0]`);
  } catch (err) {
    console.error("Failed to fetch kvkk page data from Sanity:", err);
  }

  return <KvkkContent initialData={pageData} />;
}
