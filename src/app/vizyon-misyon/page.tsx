import { getVisionMissionData } from '@/sanity/lib/queries';
import VizyonMisyonContent from './VizyonMisyonContent';

export const revalidate = 60;

export default async function VizyonMisyonPage() {
  const pageData = await getVisionMissionData();

  return <VizyonMisyonContent initialData={pageData} />;
}
