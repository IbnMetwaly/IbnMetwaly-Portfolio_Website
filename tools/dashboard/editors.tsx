import { getVercelBlobUrl } from '../../src/lib/blob';
import { TranslationsEditor } from './translations';
import React, {useEffect, useState} from 'react';
import type { SiteSection, Role, Testimonial, Recognition } from '../../src/lib/site-content';
import type { EditorProps } from './controls';
import type { Credential, PendingFile } from './model';
import { Card, Field, LocalFields, MediaField, Toggle, ItemActions, moveItem } from './controls';

const uid=()=>crypto.randomUUID();
const blank=()=>({en:'',ar:''});
const layouts=['standard','compact','wide'] as const;
function AssetThumb({path,preview}:{path:string;preview:(path:string)=>string}){
  const [failed,setFailed]=useState(false);
  if(!path || failed)return null;
  const src=path.startsWith('/')?preview(path):getVercelBlobUrl()+'/'+path.split('/').map(encodeURIComponent).join('/');
  if(/\.pdf(?:[?#]|$)/i.test(path))return <div className="pdf-tile">PDF</div>;
  return <img className="asset-preview" src={src} alt="" loading="lazy" onError={()=>setFailed(true)}/>;
}

export function StructureEditor({draft,change,upload,media}:EditorProps) {
  const sections=draft.site.sections;
  return <>
    <p>Arrange the profile sections, choose their width and spacing, or add a bilingual text and image section.</p>
    {sections.map((section,index)=><Card key={section.id} title={section.label.en || section.id} subtitle={section.type+' · '+(section.enabled?'Visible':'Hidden')}>
      <Toggle label="Show section" checked={section.enabled} onChange={v=>change(d=>{d.site.sections[index].enabled=v})}/>
      <LocalFields label="Navigation label" value={section.label} onChange={v=>change(d=>{d.site.sections[index].label=v})}/>
      <label className="field"><span>Layout</span><select value={section.layout} onChange={e=>change(d=>{d.site.sections[index].layout=e.target.value as SiteSection['layout']})}>
        {layouts.map(v=><option key={v}>{v}</option>)}
      </select></label>
      {section.type==='custom' && <>
        <LocalFields label="Section heading" value={section.label} onChange={v=>change(d=>{d.site.sections[index].label=v})}/>
        <LocalFields label="Section text" multiline value={section.body ?? blank()} onChange={v=>change(d=>{d.site.sections[index].body=v})}/>
        <MediaField label="Section image" value={section.image ?? ''} media={media} upload={upload} onChange={v=>change(d=>{d.site.sections[index].image=v})}/>
        <LocalFields label="Image description" value={section.imageAlt ?? blank()} onChange={v=>change(d=>{d.site.sections[index].imageAlt=v})}/>
      </>}
      <ItemActions index={index} count={sections.length} move={offset=>change(d=>moveItem(d.site.sections,index,offset))}
        remove={section.type==='custom'?()=>change(d=>{d.site.sections.splice(index,1)}):undefined}/>
    </Card>)}
    <button onClick={()=>change(d=>{d.site.sections.push({id:'custom-'+uid(),type:'custom',label:{en:'New section',ar:'قسم جديد'},body:blank(),layout:'standard',enabled:true})})}>Add custom section</button>
    <h2>Impact page</h2>
    {draft.site.impactSections.map((section,index)=><Card key={section.type} title={section.type} subtitle={section.enabled?'Visible':'Hidden'}>
      <Toggle label="Show section" checked={section.enabled} onChange={v=>change(d=>{d.site.impactSections[index].enabled=v})}/>
      <label className="field"><span>Layout</span><select value={section.layout} onChange={e=>change(d=>{d.site.impactSections[index].layout=e.target.value as SiteSection['layout']})}>
        {layouts.map(v=><option key={v}>{v}</option>)}
      </select></label>
      <ItemActions index={index} count={draft.site.impactSections.length} move={offset=>change(d=>moveItem(d.site.impactSections,index,offset))}/>
    </Card>)}
  </>;
}

export function ContentEditor({draft,change,upload,media,preview}:EditorProps) {
  const [query,setQuery]=useState('');
  const site=draft.site;
  const roleKeys: (keyof Omit<Role,'id'>)[]=['title','period','school','city','summary','tags','highlights','detail'];
  return <>
    <h2>Profile introduction</h2>
    {([["profile.001","Name"],["profile.002","Introduction"],["profile.004","Professional title"]] as const).map(([key,label])=><LocalFields key={key} label={label} value={site.copy[key]} multiline={key==="profile.002"} onChange={v=>change(d=>{d.site.copy[key]=v})}/>)}
    <h2>Brand and navigation</h2>
    {(['about','impact','contact','tagline'] as const).map(key=><LocalFields key={key} label={key} value={site.navigation[key]} onChange={v=>change(d=>{d.site.navigation[key]=v})}/>)}
    <h2>Contact and downloads</h2>
    {(Object.keys(site.contact) as (keyof typeof site.contact)[]).map(key=>key==="cvEn" || key==="cvAr" ? <MediaField key={key} label={key} allowPdf value={site.contact[key]} media={media} upload={upload} onChange={v=>change(d=>{d.site.contact[key]=v})}/> : <Field key={key} label={key} value={site.contact[key]} onChange={v=>change(d=>{d.site.contact[key]=v})}/>)}
    <h2>Career timeline</h2>
    {site.roles.map((role,index)=><Card key={role.id} title={role.title.en} subtitle={role.school.en}>
      {roleKeys.map(key=><LocalFields key={key} label={key} value={role[key]} multiline={['summary','highlights','detail'].includes(key)}
        onChange={v=>change(d=>{d.site.roles[index][key]=v})}/>)}
      <small>Separate tags and highlights with | in each language.</small>
      <ItemActions index={index} count={site.roles.length} move={offset=>change(d=>moveItem(d.site.roles,index,offset))}
        remove={()=>change(d=>{d.site.roles.splice(index,1)})}/>
    </Card>)}
    <button onClick={()=>change(d=>{const role:Role={id:uid(),title:blank(),period:blank(),school:blank(),city:blank(),tags:blank(),summary:blank(),highlights:blank(),detail:blank()};d.site.roles.push(role)})}>Add career role</button>
    <h2>Website text</h2>
    <p>Edit the bilingual text used in the profile and impact pages.</p>
    <Field label="Find text" value={query} onChange={setQuery}/>
    {Object.entries(site.copy).filter(([key,v])=>(key+' '+v.en+' '+v.ar).toLowerCase().includes(query.toLowerCase())).map(([key,v])=>
      <Card key={key} title={v.en.slice(0,90) || key} subtitle={key}>
        <LocalFields label="Text" value={v} multiline onChange={value=>change(d=>{d.site.copy[key]=value})}/>
      </Card>)}
    <TranslationsEditor draft={draft} change={change} upload={upload} media={media} preview={preview}/>
  </>;
}

export function DesignEditor({draft,change}:EditorProps) {
  const design=draft.site.design;
  const names:Record<string,string>={'slate-ink':'Text','script-white':'Light background','deep-lapis':'Dark background','copper':'Copper','copper-text':'Light copper','signal-teal':'Teal','deep-teal':'Primary accent','platinum':'Borders','alert':'Error'};
  const fonts=['Inter','IBM Plex Sans','Playfair Display','Cairo','IBM Plex Sans Arabic','Arial','Georgia','system-ui'];
  return <>
    <div className="design-preview" style={{background:design.colors['script-white'],color:design.colors['slate-ink'],borderRadius:design.radius+'rem'}}>
      <small>Design sample</small><h2 style={{fontFamily:design.fonts.enHeading}}>Khalid Metwaly</h2>
      <p style={{fontFamily:design.fonts.enBody}}>Language grows beyond the lesson.</p>
      <span style={{background:design.colors['deep-teal'],color:design.colors['script-white']}}>Primary action</span>
      <p dir="rtl" style={{fontFamily:design.fonts.arHeading}}>خالد متولي</p>
    </div>
    <h2>Colors</h2>
    <div className="color-grid">{Object.entries(design.colors).map(([key,value])=><label className="color-field" key={key}>
      <input type="color" value={value} onChange={e=>change(d=>{d.site.design.colors[key]=e.target.value})}/>
      <span>{names[key] ?? key}<small>{value}</small></span>
    </label>)}</div>
    <h2>Typography</h2>
    {(Object.keys(design.fonts)).map(key=><label className="field" key={key}><span>{key}</span>
      <select value={design.fonts[key]} onChange={e=>change(d=>{d.site.design.fonts[key]=e.target.value})}>
        {[...new Set([...fonts,design.fonts[key]])].map(font=><option key={font}>{font}</option>)}
      </select></label>)}
    <h2>Layout</h2>
    <label className="field"><span>Certificate order</span><select value={design.certificateOrder} onChange={e=>change(d=>{d.site.design.certificateOrder=e.target.value as typeof design.certificateOrder})}><option value="newest">Newest first</option><option value="manual">Project order</option></select></label>
    <label className="field"><span>Hero layout</span><select value={design.heroLayout} onChange={e=>change(d=>{d.site.design.heroLayout=e.target.value as typeof design.heroLayout})}>{["split","centered","image-left"].map(v=><option key={v}>{v}</option>)}</select></label>
    <label className="field"><span>Gallery layout</span><select value={design.galleryLayout} onChange={e=>change(d=>{d.site.design.galleryLayout=e.target.value as typeof design.galleryLayout})}>{["grid","list"].map(v=><option key={v}>{v}</option>)}</select></label>
    <Field label="Content width (45–100 rem)" type="number" value={String(design.width)} onChange={v=>change(d=>{d.site.design.width=Number(v)})}/>
    <Field label="Corner radius (0–2 rem)" type="number" value={String(design.radius)} onChange={v=>change(d=>{d.site.design.radius=Number(v)})}/>
  </>;
}

export function MediaEditor({draft,change,upload,onRemove,pending}:EditorProps & {onRemove:(path:string)=>void;pending:PendingFile[]}) {
  const media=draft.site.media ?? [];
  const [previews,setPreviews]=useState<Record<string,string>>({});
  useEffect(()=>{const urls=Object.fromEntries(pending.map(p=>[p.path,URL.createObjectURL(p.file)]));setPreviews(urls);return()=>Object.values(urls).forEach(url=>URL.revokeObjectURL(url))},[pending]);
  return <>
    <p>Upload images and PDFs to the project. Assign them in the branding, testimonial or certificate editors.</p>
    <label className="button upload">Upload media<input type="file" accept="image/*,.pdf" multiple onChange={e=>{
      Array.from(e.target.files ?? []).forEach(file=>upload(file));e.target.value='';
    }}/></label>
    <div className="media-grid">{media.map(m=><article className="media-tile" key={m.path}>
      {m.kind==='image'?<img src={previews[m.path] ?? m.path} alt=""/>:<div className="pdf-tile">PDF</div>}
      <strong>{m.name}</strong><small>{m.path}</small>
      <button className="danger" onClick={()=>onRemove(m.path)}>Remove</button>
    </article>)}</div>
    <h2>Brand images</h2>
    {(['portrait','logoLight','logoDark'] as const).map(key=><MediaField key={key} label={key} value={draft.site.identity[key]} media={media} upload={upload} onChange={v=>change(d=>{d.site.identity[key]=v})}/>)}
    <p>Use the contact settings under Content to change CV download paths.</p>
  </>;
}

export function TestimonialsEditor({draft,change,upload,media,preview}:EditorProps) {
  const items=draft.site.testimonials;
  return <>
    <p>Manage the testimonial gallery and its English and Arabic descriptions.</p>
    {items.map((item,index)=><Card key={item.id} title={item.en || 'New testimonial'} subtitle={item.author ?? 'Parent'}>
      <AssetThumb key={item.image} path={item.image} preview={preview}/>
      <Toggle label="Show testimonial" checked={item.enabled} onChange={v=>change(d=>{d.site.testimonials[index].enabled=v})}/>
      <LocalFields label="Description" value={item} onChange={v=>change(d=>{Object.assign(d.site.testimonials[index],v)})}/>
      <label className="field"><span>Author type</span><select value={item.author ?? 'Parent'} onChange={e=>change(d=>{d.site.testimonials[index].author=e.target.value as Testimonial['author']})}>
        {['Parent','Student','Colleague'].map(v=><option key={v}>{v}</option>)}
      </select></label>
      <MediaField label="Testimonial image" value={item.image} media={media} upload={upload} onChange={v=>change(d=>{d.site.testimonials[index].image=v})}/>
      <ItemActions index={index} count={items.length} move={offset=>change(d=>moveItem(d.site.testimonials,index,offset))}
        remove={()=>change(d=>{d.site.testimonials.splice(index,1)})}/>
    </Card>)}
    <button onClick={()=>change(d=>{d.site.testimonials.push({id:Math.max(0,...d.site.testimonials.map(m=>m.id))+1,en:'',ar:'',image:'',enabled:true,author:'Parent'})})}>Add testimonial</button>
  </>;
}

export function CertificatesEditor({draft,change,upload,media,preview}:EditorProps) {
  const [group,setGroup]=useState<keyof typeof draft.certificates>('licenses');
  const items=draft.certificates[group];
  const all=Object.values(draft.certificates).flat();
  return <>
    <h2>Featured certificates</h2>
    {draft.site.featuredCertificates.map((path,index)=><div className="featured-row" key={path}><strong>{all.find(c=>c.path===path)?.en ?? path}</strong><ItemActions index={index} count={draft.site.featuredCertificates.length} move={offset=>change(d=>moveItem(d.site.featuredCertificates,index,offset))} remove={()=>change(d=>{d.site.featuredCertificates.splice(index,1)})}/></div>)}
    <h2>Certificate gallery</h2>
    <div className="tabs">{(['licenses','core','development','additional'] as const).map(g=><button key={g} className={g===group?'active':'secondary'} onClick={()=>setGroup(g)}>{g}</button>)}</div>
    {items.map((item,index)=><Card key={index} title={item.en || 'New certificate'} subtitle={item.year}>
      <AssetThumb key={item.path} path={item.path} preview={preview}/>
      <Toggle label="Feature on certificates page" checked={draft.site.featuredCertificates.includes(item.path)} onChange={v=>change(d=>{d.site.featuredCertificates=v?[...d.site.featuredCertificates,item.path]:d.site.featuredCertificates.filter(p=>p!==item.path)})}/>
      <LocalFields label="Title" value={item} onChange={v=>change(d=>{Object.assign(d.certificates[group][index],v)})}/>
      <LocalFields label="Issuer" value={{en:item.enIssuer ?? '',ar:item.arIssuer ?? ''}} onChange={v=>change(d=>{d.certificates[group][index].enIssuer=v.en;d.certificates[group][index].arIssuer=v.ar})}/>
      <Field label="Year" value={item.year ?? ''} onChange={v=>change(d=>{d.certificates[group][index].year=v})}/>
      <MediaField label="Certificate image or PDF" allowPdf value={item.path} media={media} upload={upload} onChange={v=>change(d=>{const old=d.certificates[group][index].path;d.certificates[group][index].path=v;d.site.featuredCertificates=d.site.featuredCertificates.map(p=>p===old?v:p)})}/>
      <ItemActions index={index} count={items.length} move={offset=>change(d=>moveItem(d.certificates[group],index,offset))}
        remove={()=>change(d=>{const path=d.certificates[group][index].path;d.certificates[group].splice(index,1);if(!Object.values(d.certificates).flat().some(c=>c.path===path))d.site.featuredCertificates=d.site.featuredCertificates.filter(p=>p!==path)})}/>
    </Card>)}
    <button onClick={()=>change(d=>{const item:Credential={path:'',en:'',ar:'',year:''};d.certificates[group].push(item)})}>Add certificate</button>
    <h2>Awards and recognition</h2>
    {draft.site.recognition.map((item,index)=><Card key={item.id} title={item.title.en || 'New recognition'}>
      <AssetThumb key={item.image} path={item.image} preview={preview}/>
      <Toggle label="Show recognition" checked={item.enabled} onChange={v=>change(d=>{d.site.recognition[index].enabled=v})}/>
      {(['title','organization','description','category'] as const).map(key=><LocalFields key={key} label={key} value={item[key]} multiline={key==='description'} onChange={v=>change(d=>{d.site.recognition[index][key]=v})}/>)}
      <Field label="Year" value={item.year} onChange={v=>change(d=>{d.site.recognition[index].year=v})}/>
      <MediaField label="Award image or PDF" allowPdf value={item.image} media={media} upload={upload} onChange={v=>change(d=>{d.site.recognition[index].image=v})}/>
      <ItemActions index={index} count={draft.site.recognition.length} move={offset=>change(d=>moveItem(d.site.recognition,index,offset))}
        remove={()=>change(d=>{d.site.recognition.splice(index,1)})}/>
    </Card>)}
    <button onClick={()=>change(d=>{const item:Recognition={id:uid(),title:blank(),organization:blank(),description:blank(),category:blank(),year:'',image:'',enabled:true};d.site.recognition.push(item)})}>Add recognition</button>
  </>;
}
