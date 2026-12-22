import { site, localize } from '../lib/site-content';
import { FileText } from 'lucide-react';
import Testimonials from '../components/Testimonials';
import {useTranslation} from 'react-i18next';
import {Link} from 'react-router-dom';
import SEO from '../components/SEO';
import LazyCertificateModal from '../components/LazyCertificateModal';
import {getVercelBlobUrl} from '../lib/blob';

export default function Impact(){
  const {i18n,t}=useTranslation();
  const ar=i18n.language.startsWith('ar');
  const title=localize(site.copy["impact.001"],ar);
  const question=localize(site.copy["impact.002"],ar);
  const steps=[
    [localize(site.copy["impact.003"],ar),localize(site.copy["impact.004"],ar)],
    [localize(site.copy["impact.005"],ar),localize(site.copy["impact.006"],ar)],
    [localize(site.copy["impact.007"],ar),localize(site.copy["impact.008"],ar)]
  ];
  function renderBlock(type:string){switch(type){
case "caseStudy": return (<>     <section className="pf-wash" id="impact" tabIndex={-1}>
      <div className="pf-wrap pf-block">
        <p className="pf-label">{title} · {localize(site.copy["impact.010"],ar)}</p>
        <h1 className="pf-display">{localize(site.copy["impact.011"],ar)}</h1>
        <p className="pf-lead">{question}</p>
        <div className="pf-grid">{steps.map(([heading,body])=><div key={heading}><h2>{heading}</h2><p>{body}</p></div>)}</div>
        <section className="pf-results" aria-labelledby="outcomes">
          <h2 className="pf-label" id="outcomes">{localize(site.copy["impact.012"],ar)}</h2>
          <dl className="pf-grid">
            <div>
              <dt>{localize(site.copy["impact.013"],ar)}</dt>
              <dd><bdi dir="ltr">14,000 → 31,000+</bdi>{localize(site.copy["impact.014"],ar)}</dd>
            </div>
            <div>
              <dt>{localize(site.copy["impact.015"],ar)}</dt>
              <dd><bdi dir="ltr">75% → 96.5%</bdi>{localize(site.copy["impact.016"],ar)}</dd>
            </div>
            <div>
              <dt>{localize(site.copy["impact.017"],ar)}</dt>
              <dd><bdi dir="ltr">83%</bdi>{localize(site.copy["impact.018"],ar)}</dd>
            </div>
          </dl>
        </section>
      </div>
    </section>
 </>);
case "recognition": return (<>     <section id="recognition" tabIndex={-1} className="pf-wrap pf-block">
      <h2 className="pf-title">{t('awards.title')}</h2>
      <div className="pf-grid">
        {site.recognition.filter(item=>item.enabled).map(item=>{
          const url=item.image.startsWith('/')?item.image:getVercelBlobUrl()+'/'+item.image.split('/').map(encodeURIComponent).join('/');
          const label=localize(item.title,ar);
          return <article key={item.id}>
            <LazyCertificateModal certificateUrl={url} trigger={<button type="button" className="pf-award" aria-label={t('nav.viewCertificate')+' · '+label}>{/\.pdf(?:[?#]|$)/i.test(url)?<span><FileText aria-hidden="true"/> PDF</span>:<img src={url} alt={label} loading="lazy"/>}</button>}/>
            <p className="pf-label">{item.year} · {localize(item.category,ar)}</p><h3>{label}</h3><p>{localize(item.description,ar)}</p>
          </article>;
        })}
      </div>
    </section>
 </>);
case "testimonials": return (<>     <Testimonials/>
 </>);
case "project": return (<>     <section id="preparing-future-writers" tabIndex={-1} className="pf-wrap pf-block pf-split">
      <h2 className="pf-title">{localize(site.copy["impact.022"],ar)}</h2>
      <div><p>{localize(site.copy["impact.023"],ar)}</p>
        <div className="pf-actions"><a className="pf-link" href={site.contact.projectUrl}>{localize(site.copy["impact.024"],ar)}</a>
        <Link className="pf-btn" to="/contact">{t('nav.contact')}</Link></div>
      </div>
    </section>
 </>);
default:return null;}}
  return <>
    <SEO title={title+' | '+localize(site.copy["impact.009"],ar)} description={question}/>
{site.impactSections.filter(s=>s.enabled).map(s=><div key={s.type} data-layout={s.layout}>{renderBlock(s.type)}</div>)}
  </>
}
