import {cvDownload} from '../lib/cv'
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
  const intro=tr('I work with teachers to plan Arabic lessons, assess what students understand and choose the right support for their next step. My work spans 14+ years in Egypt and the UAE, teaching native speakers and learners of Arabic as an additional language.',
  'أعمل مع المعلمين على تخطيط دروس العربية، وتقييم ما فهمه الطلاب، واختيار الدعم المناسب لكل متعلّم. تمتد خبرتي لأكثر من ١٤ عامًا في مصر والإمارات، في تعليم العربية للناطقين بها وبغيرها.');
  const roles = [
    {
      id:'icademy', period:tr('Current','حاليًا'),
      title:tr('High School Arabic Language Learning Coach','مدرب تعلم اللغة العربية للمرحلة الثانوية'),
      school:tr('iCademy Middle East, Dubai','آي كاديمي الشرق الأوسط، دبي'),
      detail:tr('I coach high school students in Arabic and plan individual interventions to support their participation and progress.','أدرّب طلاب المرحلة الثانوية على مهارات اللغة العربية، وأضع خطط تدخل فردية لدعم مشاركتهم وتقدّمهم.')
    },
    {
      id:'aldar', period:'2024–2025',
      title:tr('Ministry of Education (MoE) Subjects Lead','مسؤول مواد وزارة التربية والتعليم'),
      school:tr('Aldar Education, Ras Al Khaimah','الدار للتعليم، رأس الخيمة'),
      detail:tr('I led the implementation of Ministry curricula and coached teachers through lesson observations and follow-up planning.','قدت تطبيق مناهج وزارة التربية والتعليم، ودعمت المعلمين من خلال الزيارات الصفية وخطط المتابعة.')
    },
    {
      id:'ens', period:'2017–2024',
      title:tr('Arabic Teacher & Curriculum Coordinator','معلم لغة عربية ومنسق مناهج'),
      school:tr('Emirates National School, Al Ain','مدرسة الإمارات الوطنية، العين'),
      detail:tr('I taught Arabic and later took on curriculum coordination. I aligned assessments with learning goals and helped teachers adopt Toddle.','درّست اللغة العربية، ثم تولّيت أيضًا تنسيق المناهج. وعملت على مواءمة التقييمات مع أهداف التعلم، وساعدت المعلمين على استخدام منصة تودل.')
    },
    {
      id:'sis', period:'2013–2017',
      title:tr('Arabic Teacher','معلم لغة عربية'),
      school:tr('Salahaldin International School, Cairo','مدرسة صلاح الدين الدولية، القاهرة'),
      detail:tr('I used regular assessments to adapt Arabic lessons to students’ different starting points.','استعنت بالتقييم المستمر لتكييف دروس العربية مع تفاوت مستويات الطلاب.')
    },
    {
      id:'ict', period:'2012–2013',
      title:tr('Arabic Language Instructor','مدرس اللغة العربية للناطقين بغيرها'),
      school:tr('International Center for Teaching Arabic, Cairo','المركز الدولي لتعليم اللغة العربية، القاهرة'),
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
    <section className="pf-wrap pf-block pf-split" id="journey" tabIndex={-1}>
      <h2 className="pf-title">{tr('Teaching & leadership','التدريس والقيادة')}</h2>
      <ol>{roles.map(role=>{
        return <li key={role.id} className="pf-role">
          <p className="pf-label"><bdi>{role.period}</bdi></p>
          <h3>{role.title}</h3><strong>{role.school}</strong>
          <p>{role.detail}</p>
          {role.id==='aldar' && <Link className="pf-link" to="/impact">{tr('Read the Al Kharran case study','اقرأ تجربة مدرسة الخران')}</Link>}
          {role.id==='ens' && <a className="pf-link" href="https://aacens.wixsite.com/futurewriters">{tr('Explore Preparing Future Writers','استكشف مشروع إعداد كتّاب المستقبل')}</a>}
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
