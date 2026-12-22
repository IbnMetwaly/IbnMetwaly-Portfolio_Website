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
      id:"icademy", period:tr("Current","حاليًا"),
      title:tr("High School Arabic Language Learning Coach","مدرب تعلم اللغة العربية للمرحلة الثانوية"),
      school:tr("iCademy Middle East","آي كاديمي الشرق الأوسط"), city:tr("Dubai","دبي"),
      tags:tr("Arabic coaching|Individual support","التدريب اللغوي|الدعم الفردي").split('|'),
      summary:tr("I support high school students through Arabic assignments and individual learning needs.","أدعم طلاب المرحلة الثانوية في مهام اللغة العربية وفق احتياجاتهم الفردية."),
      highlights:tr("Work with students on the parts of Arabic assignments they find difficult.|Plan individual interventions to support participation and progress.","أساعد الطلاب في تجاوز الصعوبات التي تواجههم في مهام العربية.|أضع خطط تدخل فردية لدعم المشاركة والتقدم.").split('|'),
      detail:tr("I coach high school students in Arabic and plan individual interventions to support their participation and progress.","أدرّب طلاب المرحلة الثانوية على مهارات اللغة العربية، وأضع خطط تدخل فردية لدعم مشاركتهم وتقدّمهم.")
    },
    {
      id:"aldar", period:tr("2024–2025","٢٠٢٤–٢٠٢٥"),
      title:tr("Ministry of Education (MoE) Subjects Lead","مسؤول مواد وزارة التربية والتعليم"),
      school:tr("Aldar Education","الدار للتعليم"), city:tr("Ras Al Khaimah","رأس الخيمة"),
      tags:tr("Curriculum leadership|Reading|Assessment","قيادة المناهج|القراءة|التقييم").split('|'),
      summary:tr("I led MoE curriculum implementation and supported teachers through coaching and a digital reading initiative at Al Kharran.","قدت تطبيق مناهج الوزارة، ودعمت المعلمين بالتوجيه ومبادرة للقراءة الرقمية في مدرسة الخران."),
      highlights:tr("Developed policies, schemes of work and improvement plans aligned with MoE frameworks.|Used lesson observations and data to plan teacher coaching and follow-up actions.|BravoBravo story counts rose from 14,000 to 31,000+ in four months.|Arabic benchmark attainment rose from 75% to 96.5% in one academic year; 83% met or exceeded expected progress.","طوّرت السياسات وخطط توزيع المنهج وخطط التحسين وفق أطر الوزارة.|وظّفت ملاحظات الزيارات الصفية والبيانات لتخطيط توجيه المعلمين ومتابعتهم.|ارتفع عدد القصص المقروءة على برافو برافو من ١٤ ألفًا إلى أكثر من ٣١ ألفًا خلال أربعة أشهر.|ارتفعت نسبة تحقيق معيار التحصيل في اختبار العربية من ٧٥٪ إلى ٩٦٫٥٪ خلال عام دراسي، وحقق ٨٣٪ من الطلاب التقدم المتوقع أو تجاوزوه.").split('|'),
      detail:tr("I oversaw curriculum implementation and instructional quality for MoE subjects, developed improvement plans and coached teachers. The team tracked reading activity and Arabic benchmark results separately.","أشرفت على تطبيق المناهج وجودة التدريس في مواد الوزارة، وطوّرت خطط التحسين ووجّهت المعلمين. وتابع الفريق نشاط القراءة ونتائج اختبار العربية المعياري كلًا على حدة.")
    },
    {
      id:"ens", period:tr("2017–2024","٢٠١٧–٢٠٢٤"),
      title:tr("Arabic Teacher & Curriculum Coordinator","معلم لغة عربية ومنسق مناهج"),
      school:tr("Emirates National School","مدرسة الإمارات الوطنية"), city:tr("Al Ain","العين"),
      tags:tr("Arabic A & B|Curriculum|EdTech","العربية أ وب|المناهج|تقنيات التعليم").split('|'),
      summary:tr("I taught Arabic and coordinated curriculum planning, assessment and digital literacy initiatives.","درّست العربية ونسّقت تخطيط المناهج والتقييم ومبادرات القراءة الرقمية."),
      highlights:tr("Aligned curriculum, assessments and instructional planning with learning goals.|Represented the National Curriculum and Al Ain campus during the Toddle rollout, supporting onboarding and content review.|Coordinated reading initiatives. ENS recorded 68,000+ BravoBravo stories and ranked first among 180 schools globally.|ENS ranked second locally and third globally on iReadArabic. I also designed and published the school’s digital portfolio for the Sharjah Award.","واءمت المناهج والتقييمات والتخطيط التعليمي مع أهداف التعلم.|مثّلت المنهاج الوطني وفرع العين في إطلاق تودل، ودعمت تدريب المعلمين ومراجعة المحتوى.|نسّقت مبادرات القراءة. تجاوز عدد القصص على برافو برافو ٦٨ ألفًا، وحلّت المدرسة أولى عالميًا بين ١٨٠ مدرسة.|حلّت المدرسة ثانية محليًا وثالثة عالميًا على اقرأ بالعربية. وصمّمت ونشرت الملف الرقمي للمدرسة لجائزة الشارقة.").split('|'),
      detail:tr("I combined classroom teaching with curriculum coordination, assessment planning and teacher support. I helped align curriculum requirements with Toddle, designed the Preparing Future Writers website and published the school’s digital portfolio for the Sharjah Award.","جمعت بين التدريس وتنسيق المناهج وتخطيط التقييم ودعم المعلمين. وساعدت في مواءمة متطلبات المنهاج مع تودل، وصمّمت موقع إعداد كتّاب المستقبل ونشرت ملف المدرسة الرقمي لجائزة الشارقة.")
    },
    {
      id:"sis", period:tr("2013–2017","٢٠١٣–٢٠١٧"),
      title:tr("Arabic Teacher","معلم لغة عربية"),
      school:tr("Salahaldin International School","مدرسة صلاح الدين الدولية"), city:tr("Cairo","القاهرة"),
      tags:tr("Assessment|Lesson planning","التقييم|تخطيط الدروس").split('|'),
      summary:tr("I planned student-centered Arabic lessons and used ongoing assessment to adapt instruction.","خططت لدروس عربية تتمحور حول الطالب، وكيّفت التدريس بالاستناد إلى التقييم المستمر."),
      highlights:tr("Developed engaging lesson plans aligned with curriculum standards.|Created classroom activities for learners with different starting points.|Monitored progress through regular assessments and collaborated with school leadership to maintain teaching quality.","أعددت خطط دروس مشوقة تتوافق مع معايير المنهاج.|صمّمت أنشطة صفية تراعي تفاوت مستويات المتعلمين.|تابعت التقدم بالتقييم المنتظم وتعاونت مع القيادة المدرسية للحفاظ على جودة التدريس.").split('|'),
      detail:tr("I developed Arabic lessons and interactive activities, monitored student progress and worked with colleagues to maintain instructional quality.","طوّرت دروس العربية وأنشطة تفاعلية، وتابعت تقدم الطلاب وعملت مع الزملاء للحفاظ على جودة التعليم.")
    },
    {
      id:"ict", period:tr("2012–2013","٢٠١٢–٢٠١٣"),
      title:tr("Arabic Language Instructor","مدرس اللغة العربية للناطقين بغيرها"),
      school:tr("International Center for Teaching Arabic","المركز الدولي لتعليم اللغة العربية"), city:tr("Cairo","القاهرة"),
      tags:tr("Conversation|Arabic as a foreign language","المحادثة|العربية للناطقين بغيرها").split('|'),
      summary:tr("I taught Arabic to speakers of other languages through personalized, communicative courses.","درّست العربية للناطقين بغيرها عبر دورات تراعي احتياجات المتعلمين وتركّز على التواصل."),
      highlights:tr("Designed personalized Arabic courses for non-native speakers.|Used communicative and immersive teaching strategies.|Built opportunities to practise Arabic in everyday situations.","صمّمت دورات عربية مخصصة للناطقين بغيرها.|استخدمت استراتيجيات التعليم التواصلي والانغماس اللغوي.|أتحت فرصًا لممارسة العربية في مواقف الحياة اليومية.").split('|'),
      detail:tr("I designed and delivered Arabic courses around learners’ needs, using conversation and immersion to build practical language skills.","صمّمت وقدّمت دورات عربية وفق احتياجات المتعلمين، مستخدمًا المحادثة والانغماس لبناء مهارات لغوية عملية.")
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
