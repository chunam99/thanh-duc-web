export type ListSectionKey = 'services' | 'reasons' | 'team' | 'partners';
export type ObjectSectionKey = 'hero' | 'about' | 'cta' | 'contact';
export type SectionKey = ListSectionKey | ObjectSectionKey;

export interface HeroContent {
  eyebrow: string;
  eyebrowEn?: string;
  companyName: string;
  companyNameEn?: string;
  description: string;
  descriptionEn?: string;
  tagline?: string;
  taglineEn?: string;
  taxId: string;
  address: string;
  addressEn?: string;
  imageUrl: string;
}

export interface AboutContent {
  title: string;
  titleEn?: string;
  body: string;
  bodyEn?: string;
  imageUrl: string;
}

export interface ServiceItem {
  id: string;
  icon: string;
  label: string;
  labelEn?: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
}

export interface ReasonItem {
  id: string;
  icon: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
}

export interface TeamItem {
  id: string;
  name: string;
  nameEn?: string;
  photoUrl: string;
  bullets: string[];
  bulletsEn?: string[];
}

export interface PartnerItem {
  id: string;
  name: string;
  nameEn?: string;
  icon: string;
  logoUrl: string;
}

export interface ListSection<T> {
  title: string;
  titleEn?: string;
  items: T[];
}

export interface CtaContent {
  headline: string;
  headlineEn?: string;
  imageUrl: string;
}

export interface ContactContent {
  title: string;
  titleEn?: string;
  address: string;
  addressEn?: string;
  email: string;
  emailSecondary?: string;
  phone: string;
  phoneSecondary?: string;
  mapUrl?: string;
}

export interface SiteContent {
  hero: HeroContent;
  about: AboutContent;
  services: ListSection<ServiceItem>;
  reasons: ListSection<ReasonItem>;
  team: ListSection<TeamItem>;
  partners: ListSection<PartnerItem>;
  cta: CtaContent;
  contact: ContactContent;
}

export const LIST_SECTIONS: ListSectionKey[] = [
  'services',
  'reasons',
  'team',
  'partners',
];

export const OBJECT_SECTIONS: ObjectSectionKey[] = [
  'hero',
  'about',
  'cta',
  'contact',
];
