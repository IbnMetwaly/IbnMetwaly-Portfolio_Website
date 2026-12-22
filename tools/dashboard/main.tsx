import React, {useEffect, useState} from 'react';
import { createRoot } from 'react-dom/client';
import { LayoutGrid, Layers, Type, Palette, Images, MessagesSquare, Award, Braces, FolderOpen, Save, ExternalLink } from 'lucide-react';
import initialSite from '../../src/data/site-content.json';
import initialCertificates from '../../src/data/certificate-assets.json';
import en from '../../src/i18n/locales/en.json';
import ar from '../../src/i18n/locales/ar.json';
import { type Workspace, type Folder, type PendingFile, validate, readWorkspace, saveWorkspace, mediaPath } from './model';
import { StructureEditor, ContentEditor, DesignEditor, MediaEditor, TestimonialsEditor, CertificatesEditor } from './editors';
import type { EditorProps } from './controls';
import './dashboard.css';

const initial = {site:initialSite,certificates:initialCertificates,locales:{en,ar}} as unknown as Workspace;
const pages=[
  ['overview','Overview',LayoutGrid],['structure','Site structure',Layers],['content','Content',Type],
  ['design','Design',Palette],['media','Media library',Images],['testimonials','Testimonials',MessagesSquare],
  ['certificates','Certificates & awards',Award],['advanced','Advanced',Braces]
] as const;
type Page=typeof pages[number][0];

function Advanced({draft,apply,exportDraft}: {draft:Workspace;apply:(value:Workspace)=>void;exportDraft:()=>void}) {
  const [json,setJson]=useState(()=>JSON.stringify(draft,null,2));
  const [message,setMessage]=useState('');
  return <>
    <p>Edit the complete configuration as JSON. Apply validates the draft before it becomes available to save.</p>
    <textarea className="json-editor" spellCheck={false} value={json} onChange={e=>{setJson(e.target.value);setMessage('')}}/>
    <div className="row"><button onClick={()=>{try{const data=JSON.parse(json);validate(data);apply(data);setMessage('Applied to the draft. Save to project when ready.')}catch(e){setMessage(String(e))}}}>Apply JSON</button>
      <button className="secondary" onClick={exportDraft}>Export current draft</button>
      <label className="button secondary upload">Import JSON<input type="file" accept=".json,application/json" onChange={async e=>{
        const file=e.target.files?.[0];if(file){setJson(await file.text());setMessage('Review the imported JSON, then select Apply JSON.')}e.target.value='';
      }}/></label></div>
    <p role="status">{message}</p>
  </>;
}

function Dashboard() {
  const [draft,setDraft]=useState<Workspace>(()=>structuredClone(initial));
  const [root,setRoot]=useState<Folder|null>(null);
  const [page,setPage]=useState<Page>('overview');
  const [dirty,setDirty]=useState(false);
  const [pending,setPending]=useState<PendingFile[]>([]);
  const [removed,setRemoved]=useState<string[]>([]);
  const [previews,setPreviews]=useState<Record<string,string>>({});
  useEffect(()=>{const urls=Object.fromEntries(pending.map(p=>[p.path,URL.createObjectURL(p.file)]));setPreviews(urls);return()=>Object.values(urls).forEach(url=>URL.revokeObjectURL(url))},[pending]);
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  useEffect(()=>{if(!dirty)return;const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=''};window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn)},[dirty]);

  const change:EditorProps['change']=edit=>{
    setDraft(previous=>{const next=structuredClone(previous);edit(next);return next});
    setDirty(true);setMessage('');
  };
  async function connect() {
    const picker=(window as unknown as {showDirectoryPicker?: (options:{mode:'readwrite'})=>Promise<Folder>}).showDirectoryPicker;
    if(!picker){setMessage('Open this dashboard in Chrome or Edge on your computer.');return}
    if(dirty && !window.confirm('Discard the current draft and open another project?'))return;
    try {
      const folder=await picker.call(window,{mode:'readwrite'});
      const data=await readWorkspace(folder);
      setRoot(folder);setDraft(data);setPending([]);setRemoved([]);setDirty(false);setMessage('Project connected.');setPage('overview');
    } catch(e) {if((e as Error).name!=='AbortError')setMessage('Choose the website project folder containing src/data. '+String(e))}
  }
  const upload:EditorProps['upload']=(file,imagesOnly=false)=>{
    try{
      const path=mediaPath(file),kind=path.endsWith('.pdf')?'pdf':'image';
      if(imagesOnly && kind==='pdf')throw Error('Choose an image for this field.');
      setPending(p=>[...p,{path,file}]);
      change(d=>{d.site.media ??= [];d.site.media.push({path,name:file.name,kind})});
      return path;
    }catch(e){setMessage(String(e));return null}
  };
  function removeMedia(path:string) {
    const references=structuredClone(draft);
    delete references.site.media;
    if(JSON.stringify(references).includes('"'+path+'"')){setMessage('This file is in use. Replace its references before removing it.');return}
    if(!window.confirm('Remove this uploaded file from the project when you save?'))return;
    const isPending=pending.some(p=>p.path===path);
    setPending(p=>p.filter(x=>x.path!==path));
    if(!isPending)setRemoved(p=>[...p,path]);
    change(d=>{d.site.media=(d.site.media ?? []).filter(m=>m.path!==path)});
  }
  async function save() {
    if(!root){await connect();return}
    setBusy(true);
    try{await saveWorkspace(root,draft,pending,removed);setPending([]);setRemoved([]);setDirty(false);setMessage('Saved to your project. Commit and push the changed files to publish through Vercel.')}
    catch(e){setMessage('Save failed. Your draft is still open. '+String(e))}
    finally{setBusy(false)}
  }
  function exportDraft() {
    const url=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='portfolio-dashboard-draft.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  const props:EditorProps={draft,change,upload,media:draft.site.media ?? [],preview:path=>previews[path] ?? path};
  const title=pages.find(p=>p[0]===page)?.[1];
  return <div className="dashboard">
    <aside>
      <div className="brand"><div className="brand-mark">IM</div><div><strong>Portfolio Studio</strong><small>Website dashboard</small></div></div>
      <nav aria-label="Dashboard sections">{pages.map(([id,label,Icon])=><button key={id} className={page===id?'selected':''} onClick={()=>setPage(id)} disabled={!root && id!=='overview'}>
        <Icon size={19}/>{label}
      </button>)}</nav>
      <div className="side-status"><span className={root?'dot connected':'dot'}/>{root?'Project connected':'No project connected'}</div>
    </aside>
    <main>
      <header><div><div className="eyebrow">Portfolio Studio / {title}</div><h1>{title}</h1></div>
        <div className="row header-actions">
          <a className="button secondary" href="/" target="_blank" rel="noreferrer"><ExternalLink size={16}/>View saved site</a>
          <button className="secondary" onClick={connect}><FolderOpen size={16}/>{root?'Change project':'Connect project'}</button>
          <button onClick={save} disabled={!dirty || busy || !root}><Save size={16}/>{busy?'Saving…':'Save to project'}</button>
        </div>
      </header>
      {message && <div className="notice" role="status">{message}</div>}
      {dirty && <div className="unsaved">Unsaved changes</div>}
      <fieldset disabled={busy} className="workspace">
        {page==='overview' && <div className="overview">
          <p className="eyebrow">Website management</p><h2>Manage your portfolio in one place.</h2>
          <p>Connect the website folder to edit its bilingual content, layout, design and media. Changes are saved to your local project.</p>
          {!root && <button onClick={connect}><FolderOpen size={17}/>Connect website folder</button>}
          <div className="overview-grid">
            {[['structure','Arrange sections','Reorder, hide or add sections.'],['design','Adjust design','Edit colors, typography and spacing.'],['media','Manage media','Upload images and PDFs.'],['testimonials','Edit testimonials','Add and organize gallery messages.'],['certificates','Manage credentials','Maintain certificates and awards.'],['content','Edit content','Update text, roles and contact details.']].map(([id,label,desc])=>
              <button className="overview-card" key={id} disabled={!root} onClick={()=>setPage(id as Page)}><strong>{label}</strong><span>{desc}</span></button>)}
          </div>
          <div className="publish-note"><strong>Publishing</strong><p>Save changes to the project, review them in your local preview, then commit and push the files to GitHub. Vercel will build the live site from the updated branch.</p></div>
        </div>}
        {root && <div className="editor">
          {page==='structure' && <StructureEditor {...props}/>}
          {page==='content' && <ContentEditor {...props}/>}
          {page==='design' && <DesignEditor {...props}/>}
          {page==='media' && <MediaEditor {...props} pending={pending} onRemove={removeMedia}/>}
          {page==='testimonials' && <TestimonialsEditor {...props}/>}
          {page==='certificates' && <CertificatesEditor {...props}/>}
          {page==='advanced' && <Advanced draft={draft} apply={value=>{setDraft(value);setDirty(true);setMessage('JSON applied to the draft.')}} exportDraft={exportDraft}/>}
        </div>}
      </fieldset>
    </main>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Dashboard/>);
