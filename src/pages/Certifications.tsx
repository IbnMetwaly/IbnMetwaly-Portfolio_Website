import { site } from '../lib/site-content';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileImage, Search } from 'lucide-react';
import LazyCertificateModal from '../components/LazyCertificateModal';
import { getVercelBlobUrl } from '../lib/blob';
import inventory from '../data/certificate-assets.json';
import './Certifications.css';

type Category = 'licenses' | 'qualifications' | 'development' | 'badges';
type Credential = {
  path: string;
  en: string;
  ar: string;
  enIssuer?: string;
  arIssuer?: string;
  year?: string;
  category: Category;
};

const group = (category: Category, assets: Omit<Credential, 'category'>[]): Credential[] =>
  assets.map(asset => ({ ...asset, category }));

const gallery = [
  ...group('licenses', inventory.licenses),
  ...group('qualifications', inventory.core),
  ...group('development', inventory.development),
  ...inventory.additional.map((asset): Credential => ({
    ...asset, category: /\/Badge_/i.test(asset.path) ? 'badges' : 'development',
  })),
];
const featured = site.featuredCertificates.flatMap(path => gallery.filter(asset => asset.path === path));
const badges = gallery.filter(asset => asset.category === 'badges');
const remaining = gallery.filter(asset => asset.category !== 'badges' && !site.featuredCertificates.includes(asset.path));
const byNewest = (a: Credential, b: Credential) => Number(b.year ?? 0) - Number(a.year ?? 0);

const filters = {
  all: ['All remaining', 'جميع المؤهلات الأخرى'],
  licenses: ['Licences', 'الرخص'],
  qualifications: ['Qualifications', 'المؤهلات'],
  development: ['Professional development', 'التطوير المهني'],
  badges: ['Badges', 'الشارات'],
} as const;
type Filter = keyof typeof filters;
const labels = {
  licenses: ['Licence', 'رخصة'],
  qualifications: ['Qualification', 'مؤهل'],
  development: ['Professional development', 'تطوير مهني'],
  badges: ['Digital badge', 'شارة رقمية'],
} as const;
const blob = getVercelBlobUrl();
const assetUrl = (asset: Credential) => {
  if (asset.path.startsWith('/')) return asset.path;
  return blob + '/' + asset.path.split('/').map(encodeURIComponent).join('/');
};

function CredentialCard({ asset, arabic, priority = false }: { asset: Credential; arabic: boolean; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  const name = arabic ? asset.ar : asset.en;
  const issuer = arabic ? asset.arIssuer : asset.enIssuer;
  const category = asset.en === 'Investigating Inquiry (Category 3)' ? (arabic ? 'ورشة البكالوريا الدولية' : 'IB workshop') : labels[asset.category][arabic ? 1 : 0];
  const url = assetUrl(asset);

  return (
    <article className={'cg-card' + (asset.category === 'badges' ? ' cg-card-badge' : '')}>
      <div className="cg-image">
        {/\.pdf(?:[?#]|$)/i.test(url) ? <span className="cg-unavailable"><FileImage size={20} aria-hidden="true"/> PDF</span> : failed ? <span className="cg-unavailable"><FileImage size={20} aria-hidden="true" />
          {arabic ? 'المعاينة غير متاحة' : 'Preview unavailable'}</span> :
          <img src={url} alt={arabic ? 'معاينة: ' + name : 'Preview: ' + name} loading={priority ? 'eager' : 'lazy'}
            decoding="async" onError={() => setFailed(true)} />}
        <LazyCertificateModal certificateUrl={url} trigger={
          <button type="button" className="cg-zoom"
            aria-label={(arabic ? 'عرض بالحجم الكامل: ' : 'View full size: ') + name}>
            <Search size={18} aria-hidden="true" />
          </button>} />
      </div>
      <div className="cg-card-copy">
        <p className="cg-category">{category}</p>
        <h3>{name}</h3>
        <p className="cg-meta">
          {issuer}{issuer && asset.year && ' · '}{asset.year && <bdi>{asset.year}</bdi>}
        </p>
      </div>
    </article>
  );
}

export default function Certifications() {
  const { i18n } = useTranslation();
  const arabic = i18n.language.startsWith('ar');
  const [filter, setFilter] = useState<Filter>('all');
  const visible = [...(filter === 'all' ? remaining : gallery.filter(asset => asset.category === filter))];
  if (site.design.certificateOrder === 'newest') visible.sort(byNewest);

  return (
    <>
      
      <div className="cg" dir={arabic ? 'rtl' : 'ltr'}>
        <div className="cg-wrap">
          <header className="cg-hero">
            <div>
              <p className="cg-eyebrow">{arabic ? 'الملف المهني' : 'Professional portfolio'}</p>
              <h2>{arabic ? 'الشهادات' : 'Certifications'}</h2>
              <p className="cg-intro">{arabic ? 'الرخص والمؤهلات والشارات' : 'Licences, qualifications and badges'}</p>
            </div>
            <section className="cg-badges" aria-labelledby="cg-badge-heading">
              <h2 id="cg-badge-heading">{arabic ? 'الشارات الرقمية' : 'Digital badges'}</h2>
              <div className="cg-badge-row">
                {badges.map(asset => {
                  const name = arabic ? asset.ar : asset.en;
                  const url = assetUrl(asset);
                  return <LazyCertificateModal key={asset.path} certificateUrl={url} trigger={
                    <button type="button" className="cg-hero-badge"
                      aria-label={(arabic ? 'عرض بالحجم الكامل: ' : 'View full size: ') + name}>
                      <img src={url} alt="" decoding="async" />
                      <span>{name}</span>
                    </button>} />;
                })}
              </div>
            </section>
          </header>
          <section className="cg-section" aria-labelledby="cg-featured-heading">
            <h2 id="cg-featured-heading">{arabic ? 'أبرز المؤهلات' : 'Featured credentials'}</h2>
            <div className="cg-featured">
              {featured.map(asset => <CredentialCard asset={asset} arabic={arabic} priority key={asset.path} />)}
            </div>
            <p className="cg-swipe">{arabic ? 'مرّر لمشاهدة المزيد' : 'Swipe for more'}</p>
          </section>
          <section className="cg-section" aria-labelledby="cg-gallery-heading">
            <div className="cg-section-title">
              <h2 id="cg-gallery-heading">{arabic ? 'المؤهلات الأخرى' : 'More credentials'}</h2>
              <span className="cg-results" role="status">{arabic ? `${visible.length} ملف` : `${visible.length} items`}</span>
            </div>
            <div className="cg-filters" role="group" aria-label={arabic ? 'تصفية المؤهلات' : 'Filter credentials'}>
              {(Object.keys(filters) as Filter[]).map(key => (
                <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
                  {filters[key][arabic ? 1 : 0]}
                </button>
              ))}
            </div>
            <div className="cg-grid" data-testid="credential-grid">
              {visible.map(asset => <CredentialCard asset={asset} arabic={arabic} key={asset.path} />)}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
