import content from '../data/site-content.json';

export type Localized = { en: string; ar: string };
export type SectionType = 'hero' | 'career' | 'philosophy' | 'skills' | 'certifications' | 'contact' | 'custom';
export type Layout = 'standard' | 'compact' | 'wide';
export type SiteSection = { id: string; type: SectionType; label: Localized; layout: Layout; enabled: boolean; body?: Localized; image?: string; imageAlt?: Localized };
export type Role = { id: string; period: Localized; title: Localized; school: Localized; city: Localized; tags: Localized; summary: Localized; highlights: Localized; detail: Localized };
export type Testimonial = { id: number; en: string; ar: string; image: string; enabled: boolean; author?: 'Parent' | 'Student' | 'Colleague' };
export type Recognition = { id: string; title: Localized; organization: Localized; description: Localized; category: Localized; year: string; image: string; enabled: boolean };
export type ImpactSection = { type: 'caseStudy' | 'recognition' | 'testimonials' | 'project'; enabled: boolean; layout: Layout };
export type SiteContent = {
  version: number;
  media?: { path:string; name:string; kind:"image"|"pdf" }[];
  identity: { portrait: string; logoLight: string; logoDark: string };
  design: { colors: Record<string,string>; fonts: Record<string,string>; width: number; radius: number; heroLayout: "split"|"centered"|"image-left"; galleryLayout: "grid"|"list"; certificateOrder: "newest"|"manual" };
  featuredCertificates: string[];
  sections: SiteSection[]; impactSections: ImpactSection[]; roles: Role[];
  copy: Record<string,Localized>; testimonials: Testimonial[]; recognition: Recognition[];
  contact: { email: string; phone: string; phoneDisplay: string; linkedin: string; projectUrl: string; cvEn: string; cvAr: string; cvNameEn: string; cvNameAr: string };
  navigation: { about: Localized; impact: Localized; contact: Localized; tagline: Localized };
};
export const site = content as SiteContent;
export const localize = (value: Localized, arabic: boolean) => arabic ? value.ar : value.en;
