import { cache } from 'react';
import { client } from './client';
import type {
  AboutDoc,
  CatalogDoc,
  GalleryDoc,
  HeroSlideDoc,
  PageDoc,
  SiteSettings,
  VisionMissionDoc,
} from '@/types/sanity';

const REVALIDATE_SECONDS = 60;

const SETTINGS_QUERY = `*[_type == "settings"][0]{
  phone,
  phone2,
  phoneRaw,
  phoneRaw2,
  email,
  address,
  googleMapsIframe,
  instagram,
  facebook,
  linkedin,
  youtube
}`;

const HERO_QUERY = `*[_type == "hero"] | order(_createdAt asc){
  _id,
  image,
  tagTR,
  tagEN,
  tagRU,
  titleTR,
  titleEN,
  titleRU,
  descTR,
  descEN,
  descRU
}`;

const ABOUT_QUERY = `*[_type == "about"][0]{
  image,
  tagTR,
  tagEN,
  tagRU,
  titleTR,
  titleEN,
  titleRU,
  leadTR,
  leadEN,
  leadRU,
  textTR,
  textEN,
  textRU,
  overlayTitleTR,
  overlayTitleEN,
  overlayTitleRU,
  overlayTextTR,
  overlayTextEN,
  overlayTextRU,
  statExperienceVal,
  statExperienceLabelTR,
  statExperienceLabelEN,
  statExperienceLabelRU,
  statFamiliesVal,
  statFamiliesLabelTR,
  statFamiliesLabelEN,
  statFamiliesLabelRU,
  statDeliveryVal,
  statDeliveryLabelTR,
  statDeliveryLabelEN,
  statDeliveryLabelRU
}`;

const CATALOG_QUERY = `*[_type == "catalog"] | order(order asc){
  _id,
  titleTR,
  titleEN,
  titleRU,
  descriptionTR,
  descriptionEN,
  descriptionRU,
  coverImage,
  "catalogFile": catalogFile{
    asset->{
      _ref,
      url
    }
  },
  order
}`;

const GALLERY_QUERY = `*[_type == "gallery"] | order(_createdAt asc){
  _id,
  image,
  category,
  titleTR,
  titleEN,
  titleRU
}`;

const PAGE_BY_SLUG_QUERY = `*[_type == "page" && slug.current == $slug][0]{
  tagTR,
  tagEN,
  tagRU,
  titleTR,
  titleEN,
  titleRU,
  subtitleTR,
  subtitleEN,
  subtitleRU,
  introTR,
  introEN,
  introRU,
  p1TR,
  p1EN,
  p1RU,
  p2TR,
  p2EN,
  p2RU,
  p3TR,
  p3EN,
  p3RU
}`;

const VISION_MISSION_QUERY = `*[_type == "visionMission"][0]{
  tagTR,
  tagEN,
  tagRU,
  titleTR,
  titleEN,
  titleRU,
  visionTitleTR,
  visionTitleEN,
  visionTitleRU,
  visionTextTR,
  visionTextEN,
  visionTextRU,
  missionTitleTR,
  missionTitleEN,
  missionTitleRU,
  missionTextTR,
  missionTextEN,
  missionTextRU,
  valuesTitleTR,
  valuesTitleEN,
  valuesTitleRU,
  valuesList[]{
    titleTR,
    titleEN,
    titleRU,
    descTR,
    descEN,
    descRU
  }
}`;

export const getSiteSettings = cache(async (): Promise<SiteSettings | null> => {
  try {
    return await client.fetch<SiteSettings | null>(
      SETTINGS_QUERY,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } }
    );
  } catch (err) {
    console.error('Failed to fetch settings from Sanity:', err);
    return null;
  }
});

export const getHomepageData = cache(async () => {
  try {
    const [settings, heroSlides, about, catalogs, galleryItems] = await Promise.all([
      getSiteSettings(),
      client.fetch<HeroSlideDoc[]>(
        HERO_QUERY,
        {},
        { next: { revalidate: REVALIDATE_SECONDS } }
      ),
      client.fetch<AboutDoc | null>(
        ABOUT_QUERY,
        {},
        { next: { revalidate: REVALIDATE_SECONDS } }
      ),
      client.fetch<CatalogDoc[]>(
        CATALOG_QUERY,
        {},
        { next: { revalidate: REVALIDATE_SECONDS } }
      ),
      client.fetch<GalleryDoc[]>(
        GALLERY_QUERY,
        {},
        { next: { revalidate: REVALIDATE_SECONDS } }
      ),
    ]);

    return {
      settings,
      heroSlides: heroSlides || [],
      about: about || null,
      catalogs: catalogs || [],
      galleryItems: galleryItems || [],
    };
  } catch (err) {
    console.error('Error fetching homepage data from Sanity:', err);
    return {
      settings: null,
      heroSlides: [] as HeroSlideDoc[],
      about: null as AboutDoc | null,
      catalogs: [] as CatalogDoc[],
      galleryItems: [] as GalleryDoc[],
    };
  }
});

export const getPageBySlug = cache(async (slug: string): Promise<PageDoc | null> => {
  try {
    return await client.fetch<PageDoc | null>(
      PAGE_BY_SLUG_QUERY,
      { slug },
      { next: { revalidate: REVALIDATE_SECONDS } }
    );
  } catch (err) {
    console.error(`Failed to fetch page (${slug}) from Sanity:`, err);
    return null;
  }
});

export const getVisionMissionData = cache(async (): Promise<VisionMissionDoc | null> => {
  try {
    return await client.fetch<VisionMissionDoc | null>(
      VISION_MISSION_QUERY,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } }
    );
  } catch (err) {
    console.error('Failed to fetch vision/mission page data from Sanity:', err);
    return null;
  }
});
