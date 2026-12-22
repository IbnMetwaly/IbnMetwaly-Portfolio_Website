import React from 'react';
import type { Localized } from '../../src/lib/site-content';
import type { Workspace, Media } from './model';

export type EditorProps = {
  draft: Workspace;
  change: (edit: (draft: Workspace) => void) => void;
  upload: (file: File, imagesOnly?: boolean) => string | null;
  media: Media[];
  preview: (path:string)=>string;
};

export function Field({ label, value, onChange, multiline = false, type = 'text', hint }: {
  label: string; value: string; onChange: (value: string) => void; multiline?: boolean; type?: string; hint?: string;
}) {
  return <label className="field"><span>{label}</span>
    {multiline ? <textarea value={value ?? ''} onChange={e=>onChange(e.target.value)} rows={3}/> :
      <input type={type} value={value ?? ''} onChange={e=>onChange(e.target.value)}/>}
    {hint && <small>{hint}</small>}
  </label>;
}

export function LocalFields({ label, value, onChange, multiline = false }: {
  label: string; value: Localized; onChange: (value: Localized) => void; multiline?: boolean;
}) {
  return <div className="local-fields">
    <Field label={label+' · English'} value={value?.en ?? ''} multiline={multiline} onChange={en=>onChange({...value,en})}/>
    <div dir="rtl"><Field label={label+' · العربية'} value={value?.ar ?? ''} multiline={multiline} onChange={ar=>onChange({...value,ar})}/></div>
  </div>;
}

export function MediaField({label,value,onChange,media,upload,allowPdf=false}: {
  label: string; value: string; onChange: (value: string)=>void; media: Media[];
  upload: EditorProps['upload']; allowPdf?: boolean;
}) {
  return <div className="media-field">
    <Field label={label+' path'} value={value} onChange={onChange} hint="Choose an uploaded file or enter an existing site or Blob path."/>
    <div className="row">
      <select aria-label={'Choose '+label} value="" onChange={e=>onChange(e.target.value)}>
        <option value="" disabled>Choose uploaded media</option>
        {media.filter(m=>allowPdf || m.kind==='image').map(m=><option key={m.path} value={m.path}>{m.name}</option>)}
      </select>
      <label className="button secondary upload">Upload file<input type="file" accept={allowPdf?'image/*,.pdf':'image/*'} onChange={e=>{
        const file=e.target.files?.[0]; if(file){const path=upload(file,!allowPdf);if(path)onChange(path)} e.target.value='';
      }}/></label>
    </div>
  </div>;
}

export function ItemActions({index,count,move,remove}: {
  index:number; count:number; move:(offset:number)=>void; remove?:()=>void;
}) {
  return <div className="row item-actions">
    <button type="button" className="secondary" disabled={index===0} onClick={()=>move(-1)} aria-label="Move up">↑</button>
    <button type="button" className="secondary" disabled={index===count-1} onClick={()=>move(1)} aria-label="Move down">↓</button>
    {remove && <button type="button" className="danger" onClick={remove}>Remove</button>}
  </div>;
}

export function moveItem<T>(list:T[],index:number,offset:number) {
  const next=index+offset;
  if(next<0 || next>=list.length)return;
  [list[index],list[next]]=[list[next],list[index]];
}

export function Toggle({label,checked,onChange}: {label:string;checked:boolean;onChange:(v:boolean)=>void}) {
  return <label className="toggle"><input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)}/><span>{label}</span></label>;
}

export function Card({title,subtitle,children,actions}: {title:string;subtitle?:string;children:React.ReactNode;actions?:React.ReactNode}) {
  return <details className="editor-card"><summary><div><strong>{title}</strong>{subtitle && <small>{subtitle}</small>}</div><span className="expand">⌄</span></summary>
    <div className="card-body">{children}{actions}</div></details>;
}
