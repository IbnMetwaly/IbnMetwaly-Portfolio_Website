import React, {useState} from 'react';
import type { EditorProps } from './controls';
import { Card, LocalFields, Field } from './controls';

function leaves(value:unknown,path:string[]=[],out:string[][]=[]):string[][] {
  if(typeof value==='string'){out.push(path);return out}
  if(value && typeof value==='object')for(const [key,child] of Object.entries(value))leaves(child,[...path,key],out);
  return out;
}
function get(value:unknown,path:string[]) {
  let current:unknown=value;
  for(const key of path)current=(current as Record<string,unknown> | undefined)?.[key];
  return typeof current==='string'?current:'';
}
function put(value:unknown,path:string[],text:string) {
  let current=value as Record<string,unknown>;
  for(const key of path.slice(0,-1)){if(!current[key] || typeof current[key]!=='object')current[key]={};current=current[key] as Record<string,unknown>}
  current[path[path.length-1]]=text;
}

export function TranslationsEditor({draft,change}:EditorProps) {
  const [query,setQuery]=useState('');
  const paths=leaves(draft.locales.en);
  const found=paths.filter(path=>(path.join('.')+' '+get(draft.locales.en,path)+' '+get(draft.locales.ar,path)).toLowerCase().includes(query.toLowerCase()));
  return <>
    <h2>Interface translations</h2>
    <p>Update shared labels, form instructions and other translated interface text. Keep placeholders such as such as the name placeholder intact.</p>
    <Field label="Find a translation key or phrase" value={query} onChange={setQuery}/>
    <small>Showing {Math.min(found.length,60)} of {found.length} matches. Search to narrow the list.</small>
    {found.slice(0,60).map(path=>{
      const key=path.join('.'),value={en:get(draft.locales.en,path),ar:get(draft.locales.ar,path)};
      return <Card key={key} title={value.en.slice(0,80) || key} subtitle={key}>
        <LocalFields label="Translation" value={value} multiline onChange={v=>change(d=>{put(d.locales.en,path,v.en);put(d.locales.ar,path,v.ar)})}/>
      </Card>;
    })}
  </>;
}
