import { client } from '@/sanity/lib/client';
import KullanimKosullariContent from './KullanimKosullariContent';

export const revalidate = 0;

export default async function KullanimKosullariPage() {
  let pageData = null;
  try {
    pageData = await client.fetch(`*[_type == "page" && slug.current == "kullanim-kosullari"][0]`);
  } catch (err) {
    console.error("Failed to fetch kullanim kosullari page data from Sanity:", err);
  }

  return <KullanimKosullariContent initialData={pageData} />;
}
