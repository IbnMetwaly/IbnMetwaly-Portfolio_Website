import {Link} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {Download} from 'lucide-react';
import SEO from '../components/SEO';
import Certifications from './Certifications';
import Contact from './Contact';

export default function Profile(){
  const {i18n,t}=useTranslation();
  const ar=i18n.language.startsWith('ar');
  const tr=(en:string,arabic:string)=>ar?arabic:en;
  const name=tr('Khalid Metwaly','خالد متولي');
  const intro=tr('I work with teachers to plan Arabic lessons, assess what students understand and choose the right support for their next step. My work spans more than 13 years in Egypt and the UAE, teaching native speakers and learners of Arabic as an additional language.',
  'أعمل مع المعلمين على تخطيط دروس العربية، وتقييم ما فهمه الطلاب، واختيار الدعم المناسب لكل متعلّم. تمتد خبرتي لأكثر من ١٣ عامًا في مصر والإمارات، في تعليم العربية للناطقين بها وبغيرها.');
  const roles=[
    tr('I led curriculum planning for Ministry subjects and coached teachers through classroom observations and follow-up meetings.','قدت تخطيط مناهج المواد الوزارية، ودعمت المعلمين بالزيارات الصفية ولقاءات المتابعة.'),
    tr('I coordinated curriculum and assessment across year groups and represented the Al Ain campus on the Toddle steering committee.','نسّقت المناهج والتقييم بين الصفوف، ومثّلت فرع العين في اللجنة التوجيهية لمنصة تودل.'),
    tr('I taught Arabic to native and additional-language learners, using classroom assessments to plan targeted support.','درّست العربية للناطقين بها وبغيرها، واستعنت بالتقييمات الصفية لتخطيط الدعم المناسب.'),
    tr('I used regular assessments to adapt Arabic lessons to students’ different starting points.','استعنت بالتقييم المستمر لتكييف دروس العربية مع تفاوت مستويات الطلاب.'),
    tr('I designed Arabic courses around the situations learners wanted to handle in everyday conversation.','صمّمت دورات في العربية انطلاقًا من المواقف التي يحتاج إليها المتعلمون في محادثاتهم اليومية.')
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
            <a className="pf-btn" href="/Khalid_Metwaly_CV.pdf" download><Download size={18}/>{tr('Download CV','تحميل السيرة الذاتية')}</a>
            <Link className="pf-link" to="/impact">{tr('Explore my work','اطّلع على أعمالي')}</Link>
          </div>
        </div>
        <img width="380" height="410" className="pf-photo" src="/images/khalid-profile.png" alt={name}/>
      </div>
    </section>
    <nav className="pf-wrap pf-index" aria-label={tr('On this page','في هذه الصفحة')}>
      {['journey','philosophy','skills','certifications','contact'].map(id=><Link className="pf-link" to={'/#'+id} key={id}>{id==='philosophy'?tr('Teaching philosophy','فلسفتي في التعليم'):t('nav.'+id)}</Link>)}
    </nav>
    <section className="pf-wrap pf-block pf-split" id="journey" tabIndex={-1}>
      <h2 className="pf-title">{tr('Teaching & leadership','التدريس والقيادة')}</h2>
      <ol>{roles.map((role,i)=>{
        const key='journey.timeline.position'+(i+1)+'.';
        return <li key={key} className="pf-role">
          <p className="pf-label">{t(key+'period')}</p>
          <h3>{t(key+'title')}</h3><strong>{t(key+'organization')}</strong>
          <p>{role}</p>
          {i===0 && <Link className="pf-link" to="/impact">{tr('Read the Al Kharran case study','اقرأ تجربة مدرسة الخران')}</Link>}
        </li>
      })}</ol>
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
