import { describe, it, expect } from 'vitest';
import site from '../data/site-content.json';
import certificates from '../data/certificate-assets.json';
import en from '../i18n/locales/en.json';
import ar from '../i18n/locales/ar.json';
import { validate, readWorkspace, saveWorkspace, mediaPath, type Workspace, type Folder } from '../../tools/dashboard/model';

const fixture=()=>structuredClone({site,certificates,locales:{en,ar}}) as unknown as Workspace;

class MemoryFolder {
  files=new Map<string,unknown>();
  dirs=new Map<string,MemoryFolder>();
  removed:string[]=[];
  async getDirectoryHandle(name:string,options?:{create?:boolean}) {
    if(!this.dirs.has(name) && options?.create)this.dirs.set(name,new MemoryFolder());
    const dir=this.dirs.get(name);if(!dir)throw Error('Missing directory');return dir;
  }
  async getFileHandle(name:string,options?:{create?:boolean}) {
    if(!this.files.has(name) && options?.create)this.files.set(name,'');
    if(!this.files.has(name))throw Error('Missing file');
    return {
      getFile:async()=>({text:async()=>String(this.files.get(name))}),
      createWritable:async()=>({write:async(value:unknown)=>{this.files.set(name,value)},close:async()=>{}})
    };
  }
  async removeEntry(name:string){this.files.delete(name);this.removed.push(name)}
}

function workspaceFolder(data:Workspace) {
  const root=new MemoryFolder(),src=new MemoryFolder(),dir=new MemoryFolder(),pub=new MemoryFolder();
  const i18n=new MemoryFolder(),locales=new MemoryFolder();src.dirs.set('i18n',i18n);i18n.dirs.set('locales',locales);
  locales.files.set('en.json',JSON.stringify(data.locales.en));locales.files.set('ar.json',JSON.stringify(data.locales.ar));
  root.dirs.set('src',src);root.dirs.set('public',pub);src.dirs.set('data',dir);
  dir.files.set('site-content.json',JSON.stringify(data.site));
  dir.files.set('certificate-assets.json',JSON.stringify(data.certificates));
  return {root,dir,pub,handle:root as unknown as Folder};
}

describe('Dashboard project editing',()=>{
  it('accepts the current website settings',()=>expect(()=>validate(fixture())).not.toThrow());
  it('rejects duplicate sections and incomplete gallery entries',()=>{
    const data=fixture();data.site.sections.push(data.site.sections[0]);
    expect(()=>validate(data)).toThrow('duplicate section');
    const other=fixture();other.certificates.licenses.push({path:'',en:'',ar:''});
    expect(()=>validate(other)).toThrow('certificate');
  });
  it('reads and writes both configuration files',async()=>{
    const data=fixture(),{handle,dir}=workspaceFolder(data);
    const loaded=await readWorkspace(handle);
    expect(loaded.site.sections).toHaveLength(data.site.sections.length);
    loaded.site.contact.email='editor@example.com';
    await saveWorkspace(handle,loaded,[],[]);
    expect(JSON.parse(String(dir.files.get('site-content.json'))).contact.email).toBe('editor@example.com');
    expect((await readWorkspace(handle)).certificates).toEqual(data.certificates);
  });
  it('writes uploads and removes only unreferenced managed media',async()=>{
    const data=fixture(),{handle,pub}=workspaceFolder(data);
    const media=new MemoryFolder();pub.dirs.set('media',media);
    media.files.set('old-12345678.png','old');
    const file=new File(['image'],'new.png',{type:'image/png'});
    await saveWorkspace(handle,data,[{path:'/media/new-12345678.png',file}],['/media/old-12345678.png']);
    expect(media.files.get('new-12345678.png')).toBe(file);
    expect(media.removed).toEqual(['old-12345678.png']);
    data.site.identity.portrait='/media/used-12345678.png';
    await saveWorkspace(handle,data,[],['/media/used-12345678.png']);
    expect(media.removed).toEqual(['old-12345678.png']);
  });
  it('rejects unsupported uploads',()=>expect(()=>mediaPath(new File(['x'],'notes.txt'))).toThrow('image or PDF'));
});
