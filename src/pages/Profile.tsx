import { Fragment } from 'react';
import { site, localize, type SiteSection } from '../lib/site-content';
import {cvDownload} from '../lib/cv'
import {Link} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {Download, CalendarDays, MapPin, ChevronDown, Award, ArrowRight, X} from 'lucide-react';
import SEO from '../components/SEO';
import Certifications from './Certifications';
import Contact from './Contact';

export default function Profile(){
  const {i18n}=useTranslation();
  const ar=i18n.language.startsWith('ar');
  const name=localize(site.copy["profile.001"],ar);
  const intro=localize(site.copy["profile.002"],ar);
  const roles = site.roles.map(role => ({...role, period:localize(role.period,ar), title:localize(role.title,ar), school:localize(role.school,ar), city:localize(role.city,ar), tags:localize(role.tags,ar).split('|'), summary:localize(role.summary,ar), highlights:localize(role.highlights,ar).split('|'), detail:localize(role.detail,ar)}));
  function renderSection(section:SiteSection){ switch(section.type){
case "hero": return (<Fragment>    <section data-layout={section.layout} id="about" tabIndex={-1} className="pf-wash">
      <div className="pf-wrap pf-hero">
        <div>
          <p className="pf-label">{localize(site.copy["profile.004"],ar)}</p>
          <h1 className="pf-display">{name}</h1>
          <p className="pf-lead">{intro}</p>
          <div className="pf-actions">
            <a className="pf-btn" {...cvDownload(i18n.language)}><Download size={18}/>{localize(site.copy["profile.005"],ar)}</a>
            <Link className="pf-link" to="/impact">{localize(site.copy["profile.006"],ar)}</Link>
          </div>
        </div>
        <img width="380" height="410" className="pf-photo" src={site.identity.portrait} alt={name}/>
      </div>
    </section><nav className="pf-wrap pf-index" aria-label={localize(site.copy["profile.007"],ar)}>{site.sections.filter(s=>s.enabled && s.type!=="hero").map(s=><Link className="pf-link" to={"/#"+s.id} key={s.id}>{localize(s.label,ar)}</Link>)}</nav></Fragment>);
case "career": return (    <section data-layout={section.layout} id="journey" tabIndex={-1} className="career">
      <div className="pf-wrap pf-block">
        <h2>{localize(site.copy["profile.009"],ar)} <span>{localize(site.copy["profile.010"],ar)}</span></h2>
        <p>{localize(site.copy["profile.011"],ar)}</p>
        <ol>{roles.map(role=>{
          const meta=<div className="career-meta">
            <span><CalendarDays size={16} aria-hidden="true"/><bdi>{role.period}</bdi></span>
            <span><MapPin size={16} aria-hidden="true"/>{role.city}</span>
          </div>
          const highlights=<ul>{role.highlights.map(item=><li key={item}>{item}</li>)}</ul>
          const links=<>
          {role.id==='aldar' && <Link className="pf-link" to="/impact">{localize(site.copy["profile.012"],ar)}</Link>}
          {role.id==='ens' && <a className="pf-link" href={site.contact.projectUrl}>{localize(site.copy["profile.013"],ar)}</a>}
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
                <h4>{localize(site.copy["profile.014"],ar)}</h4>
                {highlights}
                {links}
                <button type="button" aria-haspopup="dialog" onClick={event=>event.currentTarget.parentElement?.querySelector('dialog')?.showModal()}>
                  {localize(site.copy["profile.015"],ar)} <ArrowRight size={18} aria-hidden="true"/>
                </button>
                <dialog aria-labelledby={'role-'+role.id} onClose={event=>event.currentTarget.parentElement?.querySelector('button')?.focus()}>
                  <button type="button" aria-label={localize(site.copy["profile.016"],ar)} onClick={event=>event.currentTarget.closest('dialog')?.close()}><X aria-hidden="true"/></button>
                  <h3 id={'role-'+role.id}>{role.title} · {role.city}</h3>
                  {meta}
                  <strong>{role.school}</strong>
                  <h4>{localize(site.copy["profile.017"],ar)}</h4>
                  <p>{role.detail}</p>
                  <h4>{localize(site.copy["profile.018"],ar)}</h4>
                  {highlights}
                </dialog>
              </div>
            </details>
          </li>
        })}</ol>
      </div>
    </section>);
case "philosophy": return (    <section data-layout={section.layout} id="philosophy" tabIndex={-1} className="pf-wash">
      <div className="pf-wrap pf-block pf-split">
        <h2 className="pf-title">{localize(site.copy["profile.019"],ar)}</h2>
        <p className="pf-lead">{localize(site.copy["profile.020"],ar)}</p>
      </div>
    </section>);
case "skills": return (    <section data-layout={section.layout} id="skills" tabIndex={-1} className="pf-wrap pf-block pf-split">
      <h2 className="pf-title">{localize(site.copy["profile.021"],ar)}</h2>
      <div className="pf-list">
        <h3>{localize(site.copy["profile.022"],ar)}</h3>
        <p>{localize(site.copy["profile.023"],ar)}</p>
        <h3>{localize(site.copy["profile.024"],ar)}</h3>
        <p>{localize(site.copy["profile.025"],ar)}</p>
        <h3>{localize(site.copy["profile.026"],ar)}</h3>
        <p>{localize(site.copy["profile.027"],ar)}</p>
        <p>{localize(site.copy["profile.028"],ar)}</p>
      </div>
    </section>);
case "certifications": return (    <section data-layout={section.layout} id="certifications" tabIndex={-1}><Certifications/></section>);
case "contact": return (    <section data-layout={section.layout} id="contact" tabIndex={-1}><Contact/></section>);
case "custom": return <section id={section.id} data-layout={section.layout} tabIndex={-1} className="pf-wash"><div className="pf-wrap pf-block pf-split"><div><h2 className="pf-title">{localize(section.label,ar)}</h2><p className="pf-lead">{section.body && localize(section.body,ar)}</p></div>{section.image && <img className="pf-custom-image" src={section.image} alt={section.imageAlt ? localize(section.imageAlt,ar) : ""}/>}</div></section>;
default: return null; }}
  return <>
    <SEO title={name+' | '+localize(site.copy["profile.003"],ar)} description={intro} type="profile"/>
<>{!site.sections.some(s=>s.enabled && s.type==="hero") && <nav className="pf-wrap pf-index" aria-label={localize(site.copy["profile.007"],ar)}>{site.sections.filter(s=>s.enabled && s.type!=="hero").map(s=><Link className="pf-link" to={"/#"+s.id} key={s.id}>{localize(s.label,ar)}</Link>)}</nav>}{site.sections.filter(s=>s.enabled).map(section=><Fragment key={section.id}>{renderSection(section)}</Fragment>)}</>  </>
}
