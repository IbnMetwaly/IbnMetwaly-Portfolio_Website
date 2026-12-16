export function cvDownload(language:string) {
  return language.startsWith('ar')
    ? { href:'/cv/ar.pdf', download:'خالد متولي_2026.pdf' }
    : { href:'/cv/en.pdf', download:'Khalid Metwaly_2026.pdf' }
}
