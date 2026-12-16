import Testimonials from '../components/Testimonials';
import {useTranslation} from 'react-i18next';
import {Link} from 'react-router-dom';
import SEO from '../components/SEO';
import LazyCertificateModal from '../components/LazyCertificateModal';
import {getVercelBlobUrl} from '../lib/blob';

export default function Impact(){
  const {i18n,t}=useTranslation();
  const tr=(en:string,ar:string)=>i18n.language.startsWith('ar')?ar:en;
  const title=tr('Impact & Recognition','الأثر والتقدير');
  const question=tr('Were students reading more Arabic stories? And how well did they understand what they read? At Al Kharran Primary School, our team needed a different measure for each question.','هل يقرأ الطلاب قصصًا عربية أكثر؟ وإلى أي مدى يفهمون ما يقرؤون؟ في مدرسة الخران الابتدائية، احتجنا إلى مقياس مختلف للإجابة عن كل سؤال.');
  const steps=[
    [tr('The challenge','التحدي'),tr('The story count on BravoBravo told us how much students read. To plan support, teachers also needed to know which reading skills students could use independently.','أظهر لنا عدد القصص على منصة برافو برافو حجم القراءة. ولتخطيط الدعم، احتاج المعلمون أيضًا إلى معرفة مهارات القراءة التي يتقنها الطلاب باستقلالية.')],
    [tr('What we changed','ما غيّرناه'),tr('As MoE Subjects Lead, I worked with teachers to make digital reading part of regular Arabic practice. We used classroom observations and coaching conversations to plan follow-up support.','بصفتي مسؤول المواد الوزارية، عملت مع المعلمين على جعل القراءة الرقمية جزءًا من الممارسة المنتظمة في دروس العربية. واستندنا إلى الزيارات الصفية وجلسات التوجيه لتخطيط الدعم اللاحق.')],
    [tr('What we measured','كيف قسنا الأثر'),tr('Our students read more stories on BravoBravo. We tracked that activity through platform reports. Separately, the team used Arabic Benchmark Test results to review attainment and progress against expectations.','قرأ طلابنا قصصًا أكثر على برافو برافو، وتابعنا هذا النشاط عبر تقارير المنصة. ولتقييم التحصيل والتقدم مقارنةً بالمستوى المتوقع، حلّل الفريق نتائج اختبار اللغة العربية المعياري بشكل مستقل.')]
  ];
  return <>
    <SEO title={title+' | '+tr('Khalid Metwaly','خالد متولي')} description={question}/>
    <section className="pf-wash" id="impact" tabIndex={-1}>
      <div className="pf-wrap pf-block">
        <p className="pf-label">{title} · {tr('Al Kharran Primary School, Ras Al Khaimah','مدرسة الخران الابتدائية، رأس الخيمة')}</p>
        <h1 className="pf-display">{tr('Beyond the story count','ما وراء عدد القصص')}</h1>
        <p className="pf-lead">{question}</p>
        <div className="pf-grid">{steps.map(([heading,body])=><div key={heading}><h2>{heading}</h2><p>{body}</p></div>)}</div>
        <section className="pf-results" aria-labelledby="outcomes">
          <h2 className="pf-label" id="outcomes">{tr('Al Kharran team results','نتائج فريق مدرسة الخران')}</h2>
          <dl className="pf-grid">
            <div>
              <dt>{tr('BravoBravo reading activity','نشاط القراءة على برافو برافو')}</dt>
              <dd><bdi dir="ltr">14,000 → 31,000+</bdi>{tr('stories read in four months','قصة مقروءة خلال أربعة أشهر')}</dd>
            </div>
            <div>
              <dt>{tr('Arabic Benchmark Test (ABT) attainment','التحصيل في اختبار اللغة العربية المعياري (ABT)')}</dt>
              <dd><bdi dir="ltr">75% → 96.5%</bdi>{tr('A gain of 21.5 percentage points in one academic year','ارتفاع بمقدار 21.5 نقطة مئوية خلال عام دراسي واحد')}</dd>
            </div>
            <div>
              <dt>{tr('ABT progress','التقدم في الاختبار المعياري (ABT)')}</dt>
              <dd><bdi dir="ltr">83%</bdi>{tr('of students met or exceeded expected progress that academic year','من الطلاب حققوا التقدم المتوقع أو تجاوزوه في العام الدراسي نفسه')}</dd>
            </div>
          </dl>
        </section>
      </div>
    </section>
    <section id="recognition" tabIndex={-1} className="pf-wrap pf-block">
      <h2 className="pf-title">{t('awards.title')}</h2>
      <div className="pf-grid">
        {['award3','award4','award1','award5','award6','award2'].map(id=>{
          const key='awards.list.'+id+'.';
          const url=getVercelBlobUrl()+'/'+t(key+'certificatePath').split('/').map(encodeURIComponent).join('/');
          const label=t(key+'title');
          const team=id==='award5'||id==='award6';
          return <article key={id}>
            <LazyCertificateModal certificateUrl={url} trigger={
              <button type="button" className="pf-award" aria-label={t('nav.viewCertificate')+' · '+label}>
                <img src={url} alt={label} loading="lazy"/>
              </button>}/>
            <p className="pf-label">{t(key+'year')} · {id==='award3'?tr('Nomination','ترشيح'):team?tr('School recognition','تكريم المدرسة'):t(key+'organization')}</p>
            <h3>{label}</h3>
            <p>{id==='award3'?t(key+'organization'):team?tr('Emirates National School, Al Ain','مدرسة الإمارات الوطنية، العين'):t(key+'description')}</p>
          </article>
        })}
      </div>
    </section>
    <Testimonials/>
    <section id="preparing-future-writers" tabIndex={-1} className="pf-wrap pf-block pf-split">
      <h2 className="pf-title">{tr('Preparing Future Writers','إعداد كتّاب المستقبل')}</h2>
      <div><p>{tr('I designed and published the school’s digital portfolio for the Sharjah Award for Educational Excellence, bringing the writing project together in one place.','صمّمت ونشرت ملف المدرسة الرقمي للمشاركة في جائزة الشارقة للتفوق والتميز التربوي، وجمعت فيه أعمال مشروع إعداد كتّاب المستقبل.')}</p>
        <div className="pf-actions"><a className="pf-link" href="https://aacens.wixsite.com/futurewriters">{tr('Visit the project','زيارة المشروع')}</a>
        <Link className="pf-btn" to="/contact">{t('nav.contact')}</Link></div>
      </div>
    </section>
  </>
}
