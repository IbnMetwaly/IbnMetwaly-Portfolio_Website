import { site } from './site-content';

export function applyDesign(arabic: boolean) {
  const root = document.documentElement.style;
  const names: string[] = [];
  const set = (key: string, value: string) => { root.setProperty(key, value); names.push(key); };
  const colors = ['slate-ink','script-white','deep-lapis','copper','copper-text','signal-teal','deep-teal','platinum','alert'];
  for (const name of colors) {
    const value = site.design.colors[name];
    if (/^#[0-9a-f]{6}$/i.test(value ?? '')) set('--'+name, value);
  }
  const fonts = site.design.fonts;
  const font = (name: string, serif = false) => '"' + name.replace(/[^a-zA-Z0-9 -]/g, '') + '", ' + (serif ? 'Georgia, serif' : 'Arial, sans-serif');
  set('--font-heading', font(arabic ? fonts.arHeading : fonts.enHeading));
  set('--font-reading', font(arabic ? fonts.arBody : fonts.enBody));
  set('--font-editorial', font(arabic ? fonts.arEditorial : fonts.enEditorial, !arabic));
  set('--site-width', Math.min(100,Math.max(45,Number(site.design.width)||73.25))+'rem');
  set('--site-radius', Math.min(2,Math.max(0,Number(site.design.radius)||0))+'rem');
  const element = document.documentElement;
  element.dataset.heroLayout = site.design.heroLayout;
  element.dataset.galleryLayout = site.design.galleryLayout;
  return () => { names.forEach(name => root.removeProperty(name)); delete element.dataset.heroLayout; delete element.dataset.galleryLayout; };
}
