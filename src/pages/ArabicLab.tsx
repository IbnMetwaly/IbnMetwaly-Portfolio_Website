import {useRef,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {Lightbulb,Shuffle,RotateCcw,Check} from 'lucide-react'
import SEO from '../components/SEO'
import './ArabicLab.css'

const groups=[
  {words:['كِتاب','قارِئ','رَفّ','مَكْتَبة'],name:['In the library','في المكتبة'],hint:['Where might you borrow a story?','أين يمكنك استعارة قصّة؟']},
  {words:['مِيزان','دُكّان','بائِع','سُوق'],name:['At the market','في السوق'],hint:['Think of buying fruit by weight.','فكّر في شراء الفاكهة بالوزن.']},
  {words:['نَخْلة','نَواة','سَعَف','رُطَب'],name:['The date palm and its fruit','النخلة وثمارها'],hint:['Which tree gives us dates?','أيّ شجرة تعطينا التمر؟']},
  {words:['تَذْكِرة','حافِلة','سائِق','مَحَطّة'],name:['A bus ride','رحلة بالحافلة'],hint:['How can you cross the city without a car?','كيف تعبر المدينة من دون سيّارة؟']}
]
const start=[0,4,8,12,5,9,13,1,10,6,2,14,15,11,7,3]
const group=(id:number)=>Math.floor(id/4)
function shuffle(ids:number[]){
  const list=ids.slice()
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[list[i],list[j]]=[list[j],list[i]]
  }
  return list
}
export default function ArabicLab(){
  const {i18n}=useTranslation()
  const lang=i18n.language.startsWith('ar')?1:0
  const tr=(en:string,ar:string)=>lang?ar:en
  const [order,setOrder]=useState(start)
  const [selected,pick]=useState<number[]>([])
  const [solved,solve]=useState<number[]>([])
  const [hint,setHint]=useState(-1)
  const [wrong,setWrong]=useState(false)
  const board=useRef<HTMLDivElement>(null)
  const remaining=order.filter(id=>!solved.includes(group(id)))
  const done=solved.length===4
  const title=tr('Arabic Lab','مختبر العربية')
  const intro=tr('Pick four Arabic words that belong together. Find all four groups, then explain one connection aloud.','اختر أربع كلمات يربط بينها معنى واحد. اكتشف المجموعات الأربع، ثم اشرح أحد الروابط بصوتك.')
  function clear(){pick([]);setHint(-1);setWrong(false)}
  function check(){
    const category=group(selected[0])
    if(!selected.every(x=>group(x)===category)){setWrong(true);return}
    solve([...solved,category]);clear()
    board.current?.focus({preventScroll:true})
  }
  return <div className="pf-wash">
    <SEO title={title+' | '+tr('Rawabet','روابط')} description={intro}/>
    <div className="pf-wrap lab">
      <header>
        <p className="pf-label">{title}</p>
        <h1 lang="ar" dir="rtl">رَوَابِط</h1>
        <h2>{tr('A day in Abu Dhabi','جولة في أبوظبي')}</h2>
        <p>{intro}</p>
        <p className="lab-meta">{tr('16 words · 3–5 minutes','١٦ كلمة · ٣–٥ دقائق')}</p>
        <div className="lab-progress" aria-hidden>{groups.map((_,i)=><span key={i} data-filled={i<solved.length}/>)}</div>
        <strong>{solved.length} / 4 {tr('groups found','مجموعات مكتشفة')}</strong>
      </header>
      <div className="lab-panel" ref={board} tabIndex={-1} role="region" aria-label={tr('Word puzzle','لغز الكلمات')}>
        {solved.map(i=><div className="lab-answer" key={i}><strong><Check size={18}/>{groups[i].name[lang]}</strong><span lang="ar" dir="rtl">{groups[i].words.join(' · ')}</span></div>)}
        {!done&&<div className="lab-grid" dir="rtl" lang="ar">
          {remaining.map(id=>{
            const active=selected.includes(id)
            return <button key={id} aria-pressed={active} disabled={!active&&selected.length===4}
              onClick={()=>{setWrong(false);pick(active?selected.filter(x=>x!==id):[...selected,id])}}>
              {groups[group(id)].words[id%4]}
            </button>
          })}
        </div>}
        <div role="status" className="lab-status">
          {done?tr('Well done! Choose one group and tell someone how its four words fit together.','أحسنت! اختر مجموعة واشرح لمن معك الرابط بين كلماتها الأربع.'):
          wrong?tr('Try another combination. Tap a selected word to replace it.','جرّب مجموعة أخرى. اضغط على كلمة محدّدة لتغييرها.'):
          hint>=0?groups[hint].hint[lang]:
          (solved.length?groups[solved[solved.length-1]].name[lang]+' ✓ · ':'')+selected.length+' / 4 '+tr('selected','كلمات محدّدة')}
        </div>
        {done?<button className="pf-btn" onClick={()=>{clear();solve([]);setOrder(shuffle(start));board.current?.focus()}}><RotateCcw size={17}/>{tr('Play again','العب مجددًا')}</button>:
        <div className="lab-actions">
          <button onClick={()=>{setWrong(false);setHint(group(selected[0]??remaining[0]))}}><Lightbulb size={17}/>{tr('Hint','تلميح')}</button>
          <button onClick={()=>setOrder(shuffle(order))}><Shuffle size={17}/>{tr('Shuffle','خلط')}</button>
          <button onClick={clear} disabled={!selected.length&&hint<0}>{tr('Clear','إلغاء التحديد')}</button>
          <button className="pf-btn" onClick={check} disabled={selected.length!==4}>{tr('Check group','تحقّق')}</button>
        </div>}
      </div>
    </div>
  </div>
}
