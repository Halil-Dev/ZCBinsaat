import { client } from '@/sanity/lib/client';
import VizyonMisyonContent from './VizyonMisyonContent';

export const revalidate = 0;

export default async function VizyonMisyonPage() {
  let pageData = null;
  try {
    pageData = await client.fetch(`*[_type == "visionMission"][0]`);
  } catch (err) {
    console.error("Failed to fetch vision/mission page data from Sanity:", err);
  }

  return <VizyonMisyonContent initialData={pageData} />;
}
