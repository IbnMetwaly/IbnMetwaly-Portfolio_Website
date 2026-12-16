import {useRef,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {ZoomIn,ZoomOut,X} from 'lucide-react'

const messages=[
  {id:1, en:'Encouraging readers and staying in touch', ar:'تشجيع القراءة والتواصل مع الأسرة'},
  {id:2, en:'Supporting learning and character', ar:'دعم التعلّم وتنمية الأخلاق'},
  {id:3, en:'Patience with students and parents', ar:'الصبر مع الطلاب وأولياء الأمور'},
  {id:4, en:'A memorable year of learning', ar:'عام دراسي لا يُنسى'},
  {id:5, en:'Resources for learning Arabic as an additional language', ar:'موارد لتعلّم العربية لغةً إضافية'},
  {id:6, en:'A handwritten portrait of a teacher', ar:'وصف طالب لمعلمه بخط يده'},
  {id:7, en:'An aspiration to teach Arabic', ar:'طموح إلى تعليم اللغة العربية'},
  {id:8, en:'Classroom management and teamwork', ar:'إدارة الصف والعمل الجماعي'},
  {id:9, en:'Communication and creative lessons', ar:'التواصل والإبداع في التدريس'},
  {id:10, en:'Individual attention in fourth grade', ar:'الاهتمام الفردي في الصف الرابع'},
  {id:11, en:'Collaboration in Arabic lessons', ar:'التعاون في دروس اللغة العربية'},
  {id:12, en:'Support for a reading initiative', ar:'دعم مبادرة للقراءة'},
  {id:13, en:'Colleagues on classroom relationships', ar:'رأي الزملاء في العلاقات الصفية'},
  {id:14, en:'A school appreciation message', ar:'رسالة تقدير من المدرسة'},
  {id:15, en:'Adapting instruction to different learners', ar:'تنويع التدريس لتلبية احتياجات المتعلمين'},
  {id:16, en:'Patience and professional commitment', ar:'الصبر والتفاني في العمل'},
  {id:17, en:'Building a learner’s confidence', ar:'تعزيز ثقة المتعلّم'},
  {id:18, en:'Appreciation for the year’s work', ar:'تقدير لجهود العام الدراسي'},
  {id:19, en:'A teacher’s lasting influence', ar:'أثر المعلّم في طلابه'},
  {id:20, en:'Appreciation for teaching and mentoring', ar:'تقدير للتعليم والتوجيه'},
  {id:21, en:'Gratitude for kindness and encouragement', ar:'امتنان للّطف والتشجيع'},
  {id:22, en:'A family’s farewell message', ar:'رسالة وداع من أسرة'},
  {id:23, en:'The example a teacher sets', ar:'المعلم القدوة'},
  {id:24, en:'Creating a welcoming classroom', ar:'توفير بيئة صفية مرحّبة'},
  {id:25, en:'A new connection with Arabic', ar:'علاقة جديدة مع اللغة العربية'},
  {id:26, en:'The importance of encouragement', ar:'أهمية التشجيع'},
  {id:27, en:'A strong bond with a teacher', ar:'رابطة قوية بين الطالب ومعلمه'},
  {id:28, en:'A message about motivation', ar:'رسالة عن التحفيز'},
  {id:29, en:'Guidance inside and outside lessons', ar:'التوجيه داخل الصف وخارجه'},
]
type Message=typeof messages[number]
const src=(id:number)=>'/testimonials/'+id+'.webp'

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
      <p className="pf-note">{tr('Original messages from our school community. Personal details have been removed.','رسائل أصلية من المجتمع المدرسي بعد حجب البيانات الشخصية.')}</p>
      <ul className="pf-voices">{messages.map(m=>{
        const by=m.id===6||m.id===7?tr('Student','طالب'):m.id>=8&&m.id<=14?tr('Colleague','زميل'):tr('Parent','ولي أمر')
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
