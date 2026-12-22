import enBaseline from '../../src/i18n/locales/en.json';
import arBaseline from '../../src/i18n/locales/ar.json';
import type { SiteContent, Localized } from '../../src/lib/site-content';
import baseline from '../../src/data/site-content.json';

export type Credential = { path: string; en: string; ar: string; enIssuer?: string; arIssuer?: string; year?: string };
export type Certificates = Record<'licenses'|'core'|'development'|'additional', Credential[]>;
export type TranslationTree = { [key:string]: string | TranslationTree | TranslationTree[] | string[] };
export type Workspace = { site: SiteContent; certificates: Certificates; locales: {en:TranslationTree;ar:TranslationTree} };
export type Media = { path: string; name: string; kind: 'image'|'pdf' };
export type PendingFile = { path: string; file: File };
export type Folder = FileSystemDirectoryHandle;

export function validate(data: Workspace) {
  if (!data.locales?.en || !data.locales?.ar) throw Error('Missing language files.');
  const checkTree=(expected:unknown,actual:unknown,path:string)=>{
    if(typeof expected==='string'){if(typeof actual!=='string')throw Error('Missing translation: '+path);return;}
    if(expected && typeof expected==='object')for(const [key,value] of Object.entries(expected))checkTree(value,(actual as Record<string,unknown> | undefined)?.[key],path+'.'+key);
  };
  checkTree(enBaseline,data.locales.en,'en');checkTree(arBaseline,data.locales.ar,'ar');
  const s = data?.site;
  if (!s || s.version !== 1 || !s.identity || !s.design || !s.contact || !s.navigation ||
      !Array.isArray(s.sections) || !Array.isArray(s.roles) || !Array.isArray(s.testimonials) ||
      !Array.isArray(s.recognition) || !Array.isArray(s.impactSections) || !s.copy) throw Error('The site settings are incomplete.');
  const localized = (v: Localized | undefined) => v && typeof v.en === 'string' && typeof v.ar === 'string';
  for (const key of Object.keys(baseline.copy)) if (!localized(s.copy[key])) throw Error('Missing bilingual text: '+key);
  if (!s.design.colors || !s.design.fonts || !['split','centered','image-left'].includes(s.design.heroLayout) || !['grid','list'].includes(s.design.galleryLayout) || !Number.isFinite(s.design.width) || !Number.isFinite(s.design.radius)) throw Error('Incomplete design settings.');
  for (const key of ['enHeading','enBody','enEditorial','arHeading','arBody','arEditorial']) if (typeof s.design.fonts[key] !== 'string' || !s.design.fonts[key]) throw Error('Missing font: '+key);
  for (const key of ['slate-ink','script-white','deep-lapis','copper','copper-text','signal-teal','deep-teal','platinum','alert']) if (!s.design.colors[key]) throw Error('Missing color: '+key);
  for (const key of ['about','impact','contact','tagline'] as const) if (!localized(s.navigation[key])) throw Error('Incomplete navigation labels.');
  for (const key of ['email','phone','phoneDisplay','linkedin','projectUrl','cvEn','cvAr','cvNameEn','cvNameAr'] as const) if (typeof s.contact[key] !== 'string' || !s.contact[key]) throw Error('Missing contact setting: '+key);
  const types = ['hero','career','philosophy','skills','certifications','contact','custom'];
  const ids = new Set<string>();
  for (const item of s.sections) {
    if (!/^[a-z][a-z0-9-]*$/.test(item.id) || ids.has(item.id) || !types.includes(item.type) ||
        !['standard','compact','wide'].includes(item.layout) || !localized(item.label)) throw Error('Invalid or duplicate section.');
    if (item.type !== 'custom' && item.id !== ({hero:'about',career:'journey',philosophy:'philosophy',skills:'skills',certifications:'certifications',contact:'contact'} as Record<string,string>)[item.type]) throw Error('Built-in section IDs must stay unchanged.');
    if (item.type === 'custom' && !item.id.startsWith('custom-')) throw Error('Custom section IDs must begin with custom-.');
    ids.add(item.id);
  }
  if (!['newest','manual'].includes(s.design.certificateOrder) || !Array.isArray(s.featuredCertificates)) throw Error('Invalid certificate display settings.');
  const impactTypes = new Set<string>();
  for (const item of s.impactSections) {
    if (!['caseStudy','recognition','testimonials','project'].includes(item.type) || impactTypes.has(item.type) || !['standard','compact','wide'].includes(item.layout)) throw Error('Invalid impact section.');
    impactTypes.add(item.type);
  }
  for (const role of s.roles) for (const key of ['period','title','school','city','tags','summary','highlights','detail'] as const)
    if (!localized(role[key])) throw Error('Incomplete career entry.');
  const messageIds = new Set<number>();
  for (const m of s.testimonials) {
    if (!Number.isInteger(m.id) || messageIds.has(m.id) || !localized(m) || !m.image) throw Error('Incomplete or duplicate testimonial.');
    messageIds.add(m.id);
  }
  for (const r of s.recognition) if (!r.id || !localized(r.title) || !localized(r.category) || !localized(r.description) || !r.image) throw Error('Incomplete recognition entry.');
  for (const [key,value] of Object.entries(s.design.colors)) if (!/^#[0-9a-f]{6}$/i.test(value)) throw Error('Invalid color: '+key);
  for (const group of ['licenses','core','development','additional'] as const) {
    if (!Array.isArray(data.certificates?.[group])) throw Error('Missing certificate group: '+group);
    for (const c of data.certificates[group]) if (!c.path || !c.en || !c.ar) throw Error('Each certificate needs an image path and both titles.');
  }
  const paths=new Set(Object.values(data.certificates).flat().map(c=>c.path));
  if(s.featuredCertificates.some(path=>!paths.has(path)))throw Error('A featured certificate is missing from the gallery.');
}

export async function readWorkspace(root: Folder): Promise<Workspace> {
  const src = await root.getDirectoryHandle('src');
  const data = await src.getDirectoryHandle('data');
  const readJson = async (name: string) => JSON.parse((await (await (await data.getFileHandle(name)).getFile()).text()).replace(/^\uFEFF/,''));
  const locales = await (await src.getDirectoryHandle('i18n')).getDirectoryHandle('locales');
  const readLocale = async (name:string) => JSON.parse((await (await (await locales.getFileHandle(name)).getFile()).text()).replace(/^\uFEFF/,''));
  const result = { site: await readJson('site-content.json'), certificates: await readJson('certificate-assets.json'), locales:{en:await readLocale('en.json'),ar:await readLocale('ar.json')} };
  validate(result); return result;
}

async function writeFile(dir: Folder, name: string, value: Blob | string) {
  const file = await dir.getFileHandle(name, {create:true});
  const writer = await file.createWritable();
  await writer.write(value);
  await writer.close();
}

export async function saveWorkspace(root: Folder, data: Workspace, pending: PendingFile[], removed: string[]) {
  validate(data);
  const src = await root.getDirectoryHandle('src');
  const dir = await src.getDirectoryHandle('data');
  const media = pending.length || removed.length
    ? await (await root.getDirectoryHandle('public')).getDirectoryHandle('media', {create:true}) : null;
  for (const entry of pending) {
    const name = entry.path.split('/').pop()!;
    await writeFile(media!, name, entry.file);
  }
  await writeFile(dir,'site-content.json',JSON.stringify(data.site,null,2)+'\n');
  await writeFile(dir,'certificate-assets.json',JSON.stringify(data.certificates,null,2)+'\n');
  const locales=await (await src.getDirectoryHandle('i18n')).getDirectoryHandle('locales');
  await writeFile(locales,'en.json',JSON.stringify(data.locales.en,null,2)+'\n');
  await writeFile(locales,'ar.json',JSON.stringify(data.locales.ar,null,2)+'\n');
  for (const path of removed) {
    if (/^\/media\/[a-z0-9-]+\.(png|jpg|jpeg|webp|gif|avif|pdf)$/.test(path) &&
        !JSON.stringify(data).includes('"'+path+'"')) await media!.removeEntry(path.split('/').pop()!);
  }
}

export function mediaPath(file: File) {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  if (!['png','jpg','jpeg','webp','gif','avif','pdf'].includes(ext)) throw Error('Choose an image or PDF file.');
  if (file.size > 20 * 1024 * 1024) throw Error('Please choose a file under 20 MB.');
  const base = file.name.slice(0,-(ext.length+1)).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50) || 'media';
  return '/media/'+base+'-'+crypto.randomUUID().slice(0,8)+'.'+ext;
}
