import { site, localize } from '../lib/site-content';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, Phone, ExternalLink } from 'lucide-react';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  return (
    <footer className="pf-footer py-2xl">
      <div className="max-w-container mx-auto px-lg">
        <div className="grid md:grid-cols-3 gap-xl mb-xl">
          {/* About */}
          <div>
            <img
              src={site.identity.logoDark}
              alt={localize(site.copy["profile.001"],isArabic)}
              className="h-10 w-auto mb-md"
            />
            <p className="pf-tagline">
              {localize(site.navigation.tagline,isArabic)}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 mb-md">{t('footer.quickLinks', 'Quick Links')}</h3>
            <ul className="space-y-2">
              {[...site.sections.filter(s=>s.enabled).map(s=>({path:s.type==="hero"?"/about":s.type==="custom"?"/#"+s.id:"/"+s.id,label:localize(s.label,isArabic)})), ...(site.impactSections.some(s=>s.enabled)?[{path:"/impact",label:localize(site.navigation.impact,isArabic)}]:[])].map(link=>(<li key={link.path}><Link to={link.path} className="text-small text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-fast">{link.label}</Link></li>))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 mb-md">{t('contact.info.title')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 rtl:space-x-reverse text-small">
                <Mail className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <a
                  href={"mailto:"+site.contact.email}
                  className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-center space-x-3 rtl:space-x-reverse text-small">
                <Phone className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span>{site.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-center space-x-3 rtl:space-x-reverse text-small">
                <Linkedin className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <a
                  href={site.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors inline-flex items-center space-x-2"
                >
                  <span>{site.contact.linkedin}</span>
                  <ExternalLink className="w-4 h-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-xl border-t border-neutral-200 dark:border-neutral-700">
          <p className="text-center text-small text-neutral-600 dark:text-neutral-400">
            {t('footer.copyright').replace('2025', String(new Date().getFullYear()))}
          </p>
        </div>
      </div>
    </footer>
  );
}
