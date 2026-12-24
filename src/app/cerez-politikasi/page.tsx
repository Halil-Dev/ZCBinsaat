import { getPageBySlug } from '@/sanity/lib/queries';
import CerezPolitikasiContent from './CerezPolitikasiContent';

export const revalidate = 60;

export default async function CerezPolitikasiPage() {
  const pageData = await getPageBySlug('cerez-politikasi');

  return <CerezPolitikasiContent initialData={pageData} />;
}
