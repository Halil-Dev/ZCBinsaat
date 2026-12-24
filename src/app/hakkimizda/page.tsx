import { getPageBySlug } from '@/sanity/lib/queries';
import HakkimizdaContent from './HakkimizdaContent';

export const revalidate = 60;

export default async function HakkimizdaPage() {
  const pageData = await getPageBySlug('hakkimizda');

  return <HakkimizdaContent initialData={pageData} />;
}
