import {cvDownload} from '../lib/cv'
import {useState, useRef, useEffect} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {Menu,X,Sun,Moon,Download} from 'lucide-react';
import {useTheme} from '../context/ThemeContext';

export default function Navigation(){
  const {i18n}=useTranslation();
  const ar=i18n.language.startsWith('ar');
  const {theme,toggleTheme}=useTheme();
  const {pathname,hash,key}=useLocation();
  const lab=pathname.replace(/\/$/,'')==='/arabic-lab';
  const impact=['/awards','/impact'].includes(pathname.replace(/\/$/,'')) || ['#impact','#recognition'].includes(hash);
  const [open,setOpen]=useState(false);
  const button=useRef<HTMLButtonElement>(null);
  useEffect(()=>setOpen(false),[key]);
  return <header className="pf-head" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}
    onKeyDown={e=>{if(open && e.key==='Escape'){setOpen(false);button.current?.focus()}}}>
    <a className="pf-skip" href="#content">{ar?'انتقل إلى المحتوى':'Skip to content'}</a>
    <div className="pf-wrap pf-bar">
      <Link to="/" className="pf-logo"><img src={'/images/logo_'+theme+'.webp'} alt={ar?'خالد متولي':'Khalid Metwaly'}/></Link>
      <button className="pf-menu" ref={button} aria-controls="site-links" aria-expanded={open}
        aria-label={ar?'القائمة':'Menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav id="site-links" data-open={open} aria-label={ar?'التنقل الرئيسي':'Main'}>
        <Link to="/" aria-current={!impact&&!lab?'page':undefined}>{ar?'نبذة ومؤهلات':'About & Credentials'}</Link>
        <Link to="/impact" aria-current={impact?'page':undefined}>{ar?'الأثر والتقدير':'Impact & Recognition'}</Link>
        <Link to="/arabic-lab" aria-current={lab?'page':undefined}>{ar?'مختبر العربية':'Arabic Lab'}</Link>
        <Link to="/contact">{ar?'تواصل معي':'Contact'}</Link>
        <a className="pf-btn" {...cvDownload(i18n.language)}><Download size={17}/>{ar?'تحميل السيرة الذاتية':'Download CV'}</a>
      </nav>
      <button lang={ar?'en':'ar'} onClick={()=>{const lang=ar?'en':'ar';localStorage.setItem('language',lang);i18n.changeLanguage(lang)}}>{ar?'English':'العربية'}</button>
      <button aria-label={ar?'الوضع الداكن':'Dark mode'} aria-pressed={theme==='dark'} onClick={toggleTheme}>{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}</button>
    </div>
  </header>
}
