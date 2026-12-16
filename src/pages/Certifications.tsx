import { useTranslation } from 'react-i18next';
import { Award, FileText, BookOpen, ExternalLink } from 'lucide-react';
import LazyCertificateModal from '../components/LazyCertificateModal';
import SEO from '../components/SEO';
import { getVercelBlobUrl } from '../lib/blob';
import inventory from '../data/certificate-assets.json';

type Asset = {
  path: string;
  en: string;
  ar: string;
  enIssuer?: string;
  arIssuer?: string;
  year?: string;
};

const sections = [
  { id: 'licenses', title: 'certifications.licenses.title', icon: Award, assets: inventory.licenses },
  { id: 'core', title: 'certifications.certifications.title', icon: FileText, assets: inventory.core },
  { id: 'professional-development', title: 'certifications.professional.title', icon: BookOpen, assets: inventory.development },
  { id: 'additional', title: '', icon: BookOpen, assets: inventory.additional },
] as const;

const blob = getVercelBlobUrl();
const assetUrl = (path: string) => path.startsWith('/images/certifications/')
  ? path
  : blob + '/' + path.split('/').map(encodeURIComponent).join('/');

export default function Certifications() {
  const { t, i18n } = useTranslation();
  const arabic = i18n.language.startsWith('ar');

  return (
    <>
      <SEO title="Certifications & Licenses | Qualified Arabic Educator"
        description="Explore Khalid Metwaly's teaching licenses, certifications, and professional development in Arabic education, pedagogy, and leadership."
        type="profile" />
      <div className="pt-20">
        <header className="bg-gradient-to-br from-primary-50 to-neutral-50 py-2xl dark:from-background-dark-surface dark:to-background-dark-page">
          <div className="mx-auto max-w-container px-lg text-center">
            <h1 className="mb-md text-h1 font-bold">{t('certifications.title')}</h1>
          </div>
        </header>
        {sections.map(({ id, title, icon: Icon, assets }, index) => (
          <section key={id} id={id} aria-labelledby={id + '-title'}
            className={index % 2 === 0 ? 'bg-white py-2xl dark:bg-background-dark-surface' : 'bg-neutral-50 py-2xl dark:bg-background-dark-page'}>
            <div className="mx-auto max-w-container px-lg">
              <h2 id={id + '-title'} className="mb-xl text-center text-h2 font-bold">
                {title ? t(title) : arabic ? 'شهادات وشارات إضافية' : 'Additional Certificates & Badges'}
              </h2>
              <div className="grid gap-lg md:grid-cols-2 lg:grid-cols-3">
                {assets.map((asset: Asset) => {
                  const name = arabic ? asset.ar : asset.en;
                  const issuer = arabic ? asset.arIssuer : asset.enIssuer;
                  return (
                    <article key={asset.path} className="flex flex-col rounded-lg bg-white p-lg shadow-sm dark:bg-background-dark-elevated">
                      <div className="flex-grow">
                        <Icon aria-hidden="true" className="mb-sm h-6 w-6 text-primary-600 dark:text-primary-400" />
                        <h3 className="mb-xs text-body font-semibold">{name}</h3>
                        {issuer && <p className="mb-xs text-small text-neutral-600 dark:text-neutral-400">{issuer}</p>}
                        {asset.year && <p className="mb-md text-small font-semibold text-primary-600 dark:text-primary-400">{asset.year}</p>}
                      </div>
                      <div className="border-t border-neutral-100 pt-sm dark:border-neutral-800">
                        <LazyCertificateModal certificateUrl={assetUrl(asset.path)}
                          trigger={<button type="button" aria-label={t('certifications.viewCertificate') + ': ' + name}
                            className="inline-flex items-center gap-2 font-medium text-primary-600 underline-offset-4 hover:underline dark:text-primary-400">
                            <ExternalLink aria-hidden="true" className="h-4 w-4" />
                            {t('certifications.viewCertificate')}
                          </button>} />
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
