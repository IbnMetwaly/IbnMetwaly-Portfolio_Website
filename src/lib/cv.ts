import { site } from './site-content';

export function cvDownload(language:string) {
  return language.startsWith('ar')
    ? { href:site.contact.cvAr, download:site.contact.cvNameAr }
    : { href:site.contact.cvEn, download:site.contact.cvNameEn };
}
