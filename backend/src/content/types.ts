export type ListSectionKey = 'services' | 'reasons' | 'team' | 'partners';
export type ObjectSectionKey = 'hero' | 'about' | 'cta' | 'contact';
export type SectionKey = ListSectionKey | ObjectSectionKey;

export interface HeroContent {
  eyebrow: string;
  companyName: string;
  description: string;
  taxId: string;
  address: string;
  imageUrl: string;
}

export interface AboutContent {
  title: string;
  body: string;
  imageUrl: string;
}

export interface ServiceItem {
  id: string;
  icon: string;
  label: string;
  title: string;
  description: string;
}

export interface ReasonItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface TeamItem {
  id: string;
  name: string;
  photoUrl: string;
  bullets: string[];
}

export interface PartnerItem {
  id: string;
  name: string;
  icon: string;
  logoUrl: string;
}

export interface ListSection<T> {
  title: string;
  items: T[];
}

export interface CtaContent {
  headline: string;
  imageUrl: string;
}

export interface ContactContent {
  title: string;
  address: string;
  email: string;
  phone: string;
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
