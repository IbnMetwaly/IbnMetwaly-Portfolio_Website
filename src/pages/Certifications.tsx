import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileImage, Search } from 'lucide-react';
import LazyCertificateModal from '../components/LazyCertificateModal';
import SEO from '../components/SEO';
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
const featuredNames = ['Educational Leadership License', "Teacher's License", 'Investigating Inquiry (Category 3)'];
const featured = featuredNames.flatMap(name => gallery.filter(asset => asset.en === name));
const firstNames = ['Teaching Arabic as a Foreign Language', 'Canva Teacher Essentials Badge', 'Seesaw Pioneer Badge', 'Kagan Cooperative Learning Strategies'];
const orderedGallery = [
  ...firstNames.flatMap(name => gallery.filter(asset => asset.en === name)),
  ...gallery.filter(asset => !firstNames.includes(asset.en)),
];

const filters = {
  all: ['All', 'الكل'],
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
  if (asset.path.startsWith('/images/certifications/')) return asset.path;
  return blob + '/' + asset.path.split('/').map(encodeURIComponent).join('/');
};

function CredentialCard({ asset, arabic, priority = false }: { asset: Credential; arabic: boolean; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  const name = arabic ? asset.ar : asset.en;
  const issuer = arabic ? asset.arIssuer : asset.enIssuer;
  const category = asset.en === featuredNames[2] ? (arabic ? 'ورشة البكالوريا الدولية' : 'IB workshop') : labels[asset.category][arabic ? 1 : 0];
  const url = assetUrl(asset);

  return (
    <article className={'cg-card' + (asset.category === 'badges' ? ' cg-card-badge' : '')}>
      <div className="cg-image">
        {failed ? <span className="cg-unavailable"><FileImage size={20} aria-hidden="true" />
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
  const visible = orderedGallery.filter(asset => filter === 'all' || asset.category === filter);

  return (
    <>
      <SEO title="Certifications & Licenses | Qualified Arabic Educator"
        description="Explore Khalid Metwaly's teaching licenses, certifications, badges, and professional development."
        type="profile" />
      <div className="cg" dir={arabic ? 'rtl' : 'ltr'}>
        <div className="cg-wrap">
          <header className="cg-hero">
            <div>
              <p className="cg-eyebrow">{arabic ? 'الملف المهني' : 'Professional portfolio'}</p>
              <h1>{arabic ? 'الشهادات' : 'Certifications'}</h1>
              <p className="cg-intro">{arabic ? 'الرخص والمؤهلات والشارات' : 'Licences, qualifications and badges'}</p>
            </div>
            <div className="cg-count" aria-hidden="true">
              <strong>{gallery.length}</strong>
              <span>{arabic ? 'ملفًا' : 'Credentials'}</span>
            </div>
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
              <h2 id="cg-gallery-heading">{arabic ? 'تصفّح جميع المؤهلات' : 'Browse all credentials'}</h2>
              <span className="cg-results" role="status">{arabic ? `${visible.length} ملف` : `${visible.length} items`}</span>
            </div>
            <div className="cg-filters" role="group" aria-label={arabic ? 'تصفية المؤهلات' : 'Filter credentials'}>
              {(Object.keys(filters) as Filter[]).map(key => (
                <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
                  {filters[key][arabic ? 1 : 0]}{key === 'all' ? ` ${gallery.length}` : ''}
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
