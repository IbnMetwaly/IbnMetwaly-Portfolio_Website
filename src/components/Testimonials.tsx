import { site } from '../lib/site-content';
import {useRef,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {ZoomIn,ZoomOut,X} from 'lucide-react'

type Message=typeof site.testimonials[number]
const src=(id:number)=>site.testimonials.find(m=>m.id===id)?.image ?? ''

export default function Testimonials(){
  const {i18n}=useTranslation()
  const ar=i18n.language.startsWith('ar')
  const tr=(en:string,arabic:string)=>ar?arabic:en
  const label=(m:Message)=>ar?m.ar:m.en
  const [active,setActive]=useState<Message|null>(null)
  const [zoom,setZoom]=useState(false)
  const [failed,setFailed]=useState<number[]>([])
  const dialog=useRef<HTMLDialogElement>(null)
  const opener=useRef<HTMLButtonElement|null>(null)
  const viewport=useRef<HTMLDivElement>(null)
  const fallback=tr('This message could not be loaded.','تعذّر تحميل هذه الرسالة.')
  return <section className="pf-wash" id="testimonials" tabIndex={-1} aria-labelledby="voices">
    <div className="pf-wrap pf-block">
      <h2 className="pf-title" id="voices">{tr('Testimonials','بكلماتهم')}</h2>
      <p className="pf-note">{tr('Messages from students, families and colleagues.','رسائل من الطلاب وأولياء الأمور والزملاء.')}</p>
      <ul className="pf-voices">{site.testimonials.filter(m=>m.enabled).map(m=>{
        const by=m.author==='Student'?tr('Student','طالب'):m.author==='Colleague'?tr('Colleague','زميل'):tr('Parent','ولي أمر')
        const name=by+' · '+label(m)
        return <li key={m.id}>
          {failed.includes(m.id)?<div className="pf-note" role="status">{name} — {fallback}</div>:
          <button className="pf-message" aria-haspopup="dialog" aria-label={tr('Open message','افتح الرسالة')+' · '+name}
            onClick={e=>{opener.current=e.currentTarget;setActive(m);setZoom(false);dialog.current?.showModal()}}>
            <img src={src(m.id)} alt={label(m)} loading="lazy" decoding="async" onError={()=>setFailed(ids=>[...ids,m.id])}/>
            <span><span>{name}</span><ZoomIn size={20} aria-hidden/></span>
          </button>}
        </li>
      })}</ul>
    </div>
    <dialog ref={dialog} className="pf-reader" aria-labelledby="message-heading"
      onClose={()=>{setActive(null);opener.current?.focus({preventScroll:true})}}>
      <div className="pf-tools">
        <h3 id="message-heading">{active && label(active)}</h3>
        <button type="button" aria-pressed={zoom} onClick={()=>{setZoom(!zoom);if(viewport.current){viewport.current.scrollTop=0;viewport.current.scrollLeft=0}}}>
          {zoom?<ZoomOut size={19}/>:<ZoomIn size={19}/>}{zoom?tr('Fit','ملاءمة'):tr('Zoom','تكبير')}
        </button>
        <button type="button" onClick={()=>dialog.current?.close()}><X size={20}/>{tr('Close','إغلاق')}</button>
      </div>
      <div className="pf-viewport" tabIndex={0} ref={viewport} data-zoom={zoom} key={active?.id}>
        {active && (failed.includes(active.id)?<p role="status">{fallback}</p>:
          <img src={src(active.id)} alt={label(active)} onError={()=>setFailed(ids=>[...ids,active.id])}/>)}
      </div>
    </dialog>
  </section>
}
