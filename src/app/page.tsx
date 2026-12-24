import Hero from "@/components/Hero";
import About from "@/components/About";
import Catalog from "@/components/Catalog";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import { getHomepageData } from "@/sanity/lib/queries";

export const revalidate = 60;

export default async function Home() {
  const { settings, heroSlides, about, catalogs, galleryItems } = await getHomepageData();

  return (
    <>
      <Hero slides={heroSlides} />
      <About data={about} />
      <Catalog catalogs={catalogs} />
      <Gallery items={galleryItems} />
      <Contact settings={settings} />
    </>
  );
}
