import {cvDownload} from '../lib/cv'
import {Link} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {Download, CalendarDays, MapPin, ChevronDown, Award, ArrowRight, X} from 'lucide-react';
import SEO from '../components/SEO';
import Certifications from './Certifications';
import Contact from './Contact';

export default function Profile(){
  const {i18n,t}=useTranslation();
  const ar=i18n.language.startsWith('ar');
  const tr=(en:string,arabic:string)=>ar?arabic:en;
  const name=tr('Khalid Metwaly','خالد متولي');
  const intro=tr('I work with teachers to plan Arabic lessons, assess what students understand and choose the right support for their next step. My work spans 14+ years in Egypt and the UAE, teaching native speakers and learners of Arabic as an additional language.',
  'أعمل مع المعلمين على تخطيط دروس العربية، وتقييم ما فهمه الطلاب، واختيار الدعم المناسب لكل متعلّم. تمتد خبرتي لأكثر من ١٤ عامًا في مصر والإمارات، في تعليم العربية للناطقين بها وبغيرها.');
  const roles = [
    {
      id:'icademy', period:tr('Current','حاليًا'),
      title:tr('High School Arabic Language Learning Coach','مدرب تعلم اللغة العربية للمرحلة الثانوية'),
      school:tr('iCademy Middle East','آي كاديمي الشرق الأوسط'),
      city:tr('Dubai','دبي'),
      tags:tr('Arabic coaching|Individual support','التدريب اللغوي|الدعم الفردي').split('|'),
      summary:tr('I support high school students as they work through Arabic assignments.','أرافق طلاب المرحلة الثانوية في إنجاز مهام اللغة العربية.'),
      highlights:tr('Work with students on the parts of an assignment they find difficult.|Plan individual support around each student’s progress.','أساعد الطلاب على تجاوز الصعوبات التي تواجههم في المهام الدراسية.|أخطط للدعم الفردي في ضوء تقدّم كل طالب.').split('|'),
      detail:tr('I coach high school students in Arabic and plan individual interventions to support their participation and progress.','أدرّب طلاب المرحلة الثانوية على مهارات اللغة العربية، وأضع خطط تدخل فردية لدعم مشاركتهم وتقدّمهم.')
    },
    {
      id:'aldar', period:'2024–2025',
      title:tr('Ministry of Education (MoE) Subjects Lead','مسؤول مواد وزارة التربية والتعليم'),
      school:tr('Aldar Education','الدار للتعليم'),
      city:tr('Ras Al Khaimah','رأس الخيمة'),
      tags:tr('Curriculum leadership|Reading','قيادة المناهج|القراءة').split('|'),
      summary:tr('At Al Kharran, students more than doubled their reading on BravoBravo.','في مدرسة الخران، ارتفع عدد القصص التي قرأها الطلاب على برافو برافو إلى أكثر من الضعف.'),
      highlights:tr('Students went from reading 14,000 stories to over 31,000 in a year.|I worked with teachers to turn classroom observations into lesson plans.','ارتفع عدد القصص المقروءة من ١٤ ألفًا إلى أكثر من ٣١ ألفًا خلال عام.|عملت مع المعلمين على توظيف ملاحظات الزيارات الصفية في تخطيط الدروس.').split('|'),
      detail:tr('I led the implementation of Ministry curricula and coached teachers through lesson observations and follow-up planning.','قدت تطبيق مناهج وزارة التربية والتعليم، ودعمت المعلمين من خلال الزيارات الصفية وخطط المتابعة.')
    },
    {
      id:'ens', period:'2017–2024',
      title:tr('Arabic Teacher & Curriculum Coordinator','معلم لغة عربية ومنسق مناهج'),
      school:tr('Emirates National School','مدرسة الإمارات الوطنية'),
      city:tr('Al Ain','العين'),
      tags:tr('Arabic A & B|Curriculum|EdTech','العربية أ وب|المناهج|تقنيات التعليم').split('|'),
      summary:tr('I moved from teaching Arabic to coordinating the national curriculum alongside my classroom work.','بدأت بتدريس العربية ثم توليت تنسيق المنهاج الوطني إلى جانب عملي الصفي.'),
      highlights:tr('I designed the Preparing Future Writers website to showcase student writing.|I represented the national curriculum team on the Toddle steering committee.','صمّمت موقع «إعداد كتّاب المستقبل» لعرض كتابات الطلاب.|مثّلت فريق المنهاج الوطني في اللجنة التوجيهية لمنصة تودل.').split('|'),
      detail:tr('I taught Arabic and later took on curriculum coordination. I aligned assessments with learning goals and helped teachers adopt Toddle.','درّست اللغة العربية، ثم تولّيت أيضًا تنسيق المناهج. وعملت على مواءمة التقييمات مع أهداف التعلم، وساعدت المعلمين على استخدام منصة تودل.')
    },
    {
      id:'sis', period:'2013–2017',
      title:tr('Arabic Teacher','معلم لغة عربية'),
      school:tr('Salahaldin International School','مدرسة صلاح الدين الدولية'),
      city:tr('Cairo','القاهرة'),
      tags:tr('Assessment|Differentiation','التقييم|التمايز').split('|'),
      summary:tr('My Arabic classes brought together learners at different levels.','جمعت صفوفي طلابًا بمستويات متفاوتة في اللغة العربية.'),
      highlights:tr('I checked students’ understanding throughout the course.|I adjusted lesson activities to match what students were ready to learn.','تابعت فهم الطلاب على مدار العام الدراسي.|عدّلت الأنشطة وفقًا لما كان الطلاب مستعدين لتعلّمه.').split('|'),
      detail:tr('I used regular assessments to adapt Arabic lessons to students’ different starting points.','استعنت بالتقييم المستمر لتكييف دروس العربية مع تفاوت مستويات الطلاب.')
    },
    {
      id:'ict', period:'2012–2013',
      title:tr('Arabic Language Instructor','مدرس اللغة العربية للناطقين بغيرها'),
      school:tr('International Center for Teaching Arabic','المركز الدولي لتعليم اللغة العربية'),
      city:tr('Cairo','القاهرة'),
      tags:tr('Conversation|Arabic as a foreign language','المحادثة|العربية لغة أجنبية').split('|'),
      summary:tr('I taught Arabic to speakers of other languages in Cairo.','درّست العربية للناطقين بغيرها في القاهرة.'),
      highlights:tr('I built lessons around situations learners encountered outside class.|I gave learners opportunities to practise everyday conversations.','بنيت الدروس على مواقف يواجهها المتعلمون خارج الصف.|أتحت للمتعلمين فرصًا للتدرّب على المحادثات اليومية.').split('|'),
      detail:tr('I designed conversational Arabic courses around learners’ everyday needs.','صمّمت دورات في المحادثة العربية انطلاقًا من احتياجات المتعلمين اليومية.')
    }
  ];
  return <>
    <SEO title={name+' | '+tr('About & Credentials','نبذة ومؤهلات')} description={intro} type="profile"/>
    <section id="about" tabIndex={-1} className="pf-wash">
      <div className="pf-wrap pf-hero">
        <div>
          <p className="pf-label">{tr('Arabic Language Specialist & Educational Leader','متخصص في اللغة العربية وقيادي تربوي')}</p>
          <h1 className="pf-display">{name}</h1>
          <p className="pf-lead">{intro}</p>
          <div className="pf-actions">
            <a className="pf-btn" {...cvDownload(i18n.language)}><Download size={18}/>{tr('Download CV','تحميل السيرة الذاتية')}</a>
            <Link className="pf-link" to="/impact">{tr('Explore my work','اطّلع على أعمالي')}</Link>
          </div>
        </div>
        <img width="380" height="410" className="pf-photo" src="/images/khalid-profile.png" alt={name}/>
      </div>
    </section>
    <nav className="pf-wrap pf-index" aria-label={tr('On this page','في هذه الصفحة')}>
      {['journey','philosophy','skills','certifications','contact'].map(id=><Link className="pf-link" to={'/#'+id} key={id}>{id==='philosophy'?tr('Teaching philosophy','فلسفتي في التعليم'):t('nav.'+id)}</Link>)}
    </nav>
    <section id="journey" tabIndex={-1} className="career">
      <div className="pf-wrap pf-block">
        <h2>{tr('Career','مسيرتي')} <span>{tr('Timeline','المهنية')}</span></h2>
        <p>{tr('From teaching Arabic in Cairo to leading curriculum work in the UAE.','من تدريس العربية في القاهرة إلى قيادة تطوير المناهج في الإمارات.')}</p>
        <ol>{roles.map(role=>{
          const meta=<div className="career-meta">
            <span><CalendarDays size={16} aria-hidden="true"/><bdi>{role.period}</bdi></span>
            <span><MapPin size={16} aria-hidden="true"/>{role.city}</span>
          </div>
          const highlights=<ul>{role.highlights.map(item=><li key={item}>{item}</li>)}</ul>
          const links=<>
          {role.id==='aldar' && <Link className="pf-link" to="/impact">{tr('Read the Al Kharran case study','اقرأ تجربة مدرسة الخران')}</Link>}
          {role.id==='ens' && <a className="pf-link" href="https://aacens.wixsite.com/futurewriters">{tr('Explore Preparing Future Writers','استكشف مشروع إعداد كتّاب المستقبل')}</a>}
          </>
          return <li key={role.id} className="pf-role">
            <details>
              <summary>
                <h3>{role.title}<ChevronDown aria-hidden="true"/></h3>
                {meta}
                <strong><Award size={16} aria-hidden="true"/>{role.school}</strong>
                <p>{role.summary}</p>
                <div className="career-tags">{role.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
              </summary>
              <div className="career-more">
                <h4>{tr('Key highlights','أبرز المحطات')}</h4>
                {highlights}
                {links}
                <button type="button" aria-haspopup="dialog" onClick={event=>event.currentTarget.parentElement?.querySelector('dialog')?.showModal()}>
                  {tr('View full details','عرض التفاصيل كاملة')} <ArrowRight size={18} aria-hidden="true"/>
                </button>
                <dialog aria-labelledby={'role-'+role.id} onClose={event=>event.currentTarget.parentElement?.querySelector('button')?.focus()}>
                  <button type="button" aria-label={tr('Close','إغلاق')} onClick={event=>event.currentTarget.closest('dialog')?.close()}><X aria-hidden="true"/></button>
                  <h3 id={'role-'+role.id}>{role.title} · {role.city}</h3>
                  {meta}
                  <strong>{role.school}</strong>
                  <h4>{tr('About the role','عن الدور')}</h4>
                  <p>{role.detail}</p>
                  <h4>{tr('Key highlights','أبرز المحطات')}</h4>
                  {highlights}
                </dialog>
              </div>
            </details>
          </li>
        })}</ol>
      </div>
    </section>
    <section id="philosophy" tabIndex={-1} className="pf-wash">
      <div className="pf-wrap pf-block pf-split">
        <h2 className="pf-title">{tr('Teaching philosophy','فلسفتي في التعليم')}</h2>
        <p className="pf-lead">{tr('When a student finishes a story, I want to hear what they think happened and which words led them there. Their answer helps me decide whether to revisit vocabulary, model an inference or offer a more challenging text.','عندما ينتهي الطالب من قراءة قصة، أسأله عمّا فهمه، وعن الكلمات التي قادته إلى هذا الفهم. ومن إجابته أحدد إن كنا بحاجة إلى مراجعة المفردات، أو التدرّب على الاستنتاج، أو الانتقال إلى نص أكثر تحديًا.')}</p>
      </div>
    </section>
    <section id="skills" tabIndex={-1} className="pf-wrap pf-block pf-split">
      <h2 className="pf-title">{tr('Skills & education','المهارات والتعليم')}</h2>
      <div className="pf-list">
        <h3>{tr('Curriculum & assessment','المناهج والتقييم')}</h3>
        <p>{tr('Arabic A and B, UAE Ministry standards, IB Primary Years Programme and Arabic Benchmark Test analysis.','العربية للناطقين بها وبغيرها، ومعايير وزارة التربية والتعليم الإماراتية، وبرنامج السنوات الابتدائية للبكالوريا الدولية، وتحليل نتائج اختبار العربية المعياري.')}</p>
        <h3>{tr('Teacher development & technology','تطوير المعلمين والتقنية')}</h3>
        <p>{tr('Instructional coaching, lesson observation and teacher training on Toddle, BravoBravo and iReadArabic.','التوجيه التربوي والملاحظة الصفية وتدريب المعلمين على استخدام منصات تودل وبرافو برافو وأقرأ بالعربية.')}</p>
        <h3>{tr('Education','المؤهلات العلمية')}</h3>
        <p>{tr('BA in Arabic Language and Literature, Cairo University (2011)','ليسانس اللغة العربية وآدابها، جامعة القاهرة (٢٠١١)')}</p>
        <p>{tr('Pedagogy and Teaching Skills, Ain Shams University (2015)','أصول التربية ومهارات التدريس، جامعة عين شمس (٢٠١٥)')}</p>
      </div>
    </section>
    <section id="certifications" tabIndex={-1}><Certifications/></section>
    <section id="contact" tabIndex={-1}><Contact/></section>
  </>
}
