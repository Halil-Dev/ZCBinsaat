import { getPageBySlug } from '@/sanity/lib/queries';
import KullanimKosullariContent from './KullanimKosullariContent';

export const revalidate = 60;

export default async function KullanimKosullariPage() {
  const pageData = await getPageBySlug('kullanim-kosullari');

  return <KullanimKosullariContent initialData={pageData} />;
}
