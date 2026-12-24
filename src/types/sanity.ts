import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

export interface SiteSettings {
  phone?: string;
  phone2?: string;
  phoneRaw?: string;
  phoneRaw2?: string;
  email?: string;
  address?: string;
  googleMapsIframe?: string;
  instagram?: string;
  facebook?: string;
  linkedin?: string;
  youtube?: string;
}

export interface HeroSlideDoc {
  _id: string;
  image?: SanityImageSource;
  tagTR?: string;
  tagEN?: string;
  tagRU?: string;
  titleTR?: string;
  titleEN?: string;
  titleRU?: string;
  descTR?: string;
  descEN?: string;
  descRU?: string;
}

export interface AboutDoc {
  image?: SanityImageSource;
  tagTR?: string;
  tagEN?: string;
  tagRU?: string;
  titleTR?: string;
  titleEN?: string;
  titleRU?: string;
  leadTR?: string;
  leadEN?: string;
  leadRU?: string;
  textTR?: string;
  textEN?: string;
  textRU?: string;
  overlayTitleTR?: string;
  overlayTitleEN?: string;
  overlayTitleRU?: string;
  overlayTextTR?: string;
  overlayTextEN?: string;
  overlayTextRU?: string;
  statExperienceVal?: string;
  statExperienceLabelTR?: string;
  statExperienceLabelEN?: string;
  statExperienceLabelRU?: string;
  statFamiliesVal?: string;
  statFamiliesLabelTR?: string;
  statFamiliesLabelEN?: string;
  statFamiliesLabelRU?: string;
  statDeliveryVal?: string;
  statDeliveryLabelTR?: string;
  statDeliveryLabelEN?: string;
  statDeliveryLabelRU?: string;
}

export interface CatalogDoc {
  _id: string;
  titleTR?: string;
  titleEN?: string;
  titleRU?: string;
  descriptionTR?: string;
  descriptionEN?: string;
  descriptionRU?: string;
  coverImage?: SanityImageSource;
  catalogFile?: {
    asset?: {
      _ref?: string;
      url?: string;
    };
  };
  order?: number;
}

export type GalleryCategory = 'exterior' | 'interior' | 'social';

export interface GalleryDoc {
  _id: string;
  image?: SanityImageSource;
  category?: GalleryCategory;
  titleTR?: string;
  titleEN?: string;
  titleRU?: string;
}

export interface PageDoc {
  tagTR?: string;
  tagEN?: string;
  tagRU?: string;
  titleTR?: string;
  titleEN?: string;
  titleRU?: string;
  subtitleTR?: string;
  subtitleEN?: string;
  subtitleRU?: string;
  introTR?: string;
  introEN?: string;
  introRU?: string;
  p1TR?: string;
  p1EN?: string;
  p1RU?: string;
  p2TR?: string;
  p2EN?: string;
  p2RU?: string;
  p3TR?: string;
  p3EN?: string;
  p3RU?: string;
}

export interface VisionMissionValueItem {
  titleTR?: string;
  titleEN?: string;
  titleRU?: string;
  descTR?: string;
  descEN?: string;
  descRU?: string;
}

export interface VisionMissionDoc {
  tagTR?: string;
  tagEN?: string;
  tagRU?: string;
  titleTR?: string;
  titleEN?: string;
  titleRU?: string;
  visionTitleTR?: string;
  visionTitleEN?: string;
  visionTitleRU?: string;
  visionTextTR?: string;
  visionTextEN?: string;
  visionTextRU?: string;
  missionTitleTR?: string;
  missionTitleEN?: string;
  missionTitleRU?: string;
  missionTextTR?: string;
  missionTextEN?: string;
  missionTextRU?: string;
  valuesTitleTR?: string;
  valuesTitleEN?: string;
  valuesTitleRU?: string;
  valuesList?: VisionMissionValueItem[];
}
