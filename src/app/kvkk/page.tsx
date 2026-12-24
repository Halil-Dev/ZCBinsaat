import { getPageBySlug } from '@/sanity/lib/queries';
import KvkkContent from './KvkkContent';

export const revalidate = 60;

export default async function KvkkPage() {
  const pageData = await getPageBySlug('kvkk');

  return <KvkkContent initialData={pageData} />;
}
