import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { CategoryOverview, EquipmentItem, Lang } from '../types';

interface CategoryVersionsPageProps {
  category: CategoryOverview;
  versions: EquipmentItem[];
  lang: Lang;
  t: Translations;
  onBack: () => void;
  onSelectVersion: (version: EquipmentItem) => void;
}

export function CategoryVersionsPage({
  category,
  versions,
  lang,
  t,
  onBack,
  onSelectVersion,
}: CategoryVersionsPageProps) {
  return (
    <section className="product-detail-page" aria-label={category.name[lang]}>
      <div className="container">
        <div className="detail-topbar">
          <button
            type="button"
            className="btn-outline"
            onClick={onBack}
            data-testid="back-to-categories"
          >
            <ArrowLeft size={17} />
            <span>{t.catalog.backToCategories}</span>
          </button>

          <span className="mono-kicker">
            {t.catalog.versionsPageCode} • {t.catalog.versionsCountLabel(versions.length)}
          </span>
        </div>

        <div className="section-head-row" style={{ marginBottom: 28 }}>
          <div>
            <span className="mono-kicker">{category.name[lang]}</span>
            <h1 className="section-heading" style={{ marginTop: 8 }}>
              {category.name[lang]}
            </h1>
          </div>
          <p className="section-desc">{t.catalog.versionsPageSubtitle}</p>
        </div>

        <div className="gear-grid">
          {versions.map((ver) => (
            <article key={ver.id} className="gear-card clean-card">
              <button
                type="button"
                className="gear-card-trigger"
                onClick={() => onSelectVersion(ver)}
                aria-label={`${ver.name[lang]} — ${t.catalog.viewUnitsHint}`}
                data-testid={`version-card-${ver.id}`}
              >
                <div className="gear-media">
                  <img src={ver.image} alt={ver.name[lang]} loading="lazy" />
                  <span className="gear-hover-pill">
                    <span>{t.catalog.viewUnitsHint.replace(' →', '')}</span>
                    <ArrowUpRight size={14} />
                  </span>
                </div>

                <div className="gear-body clean-body">
                  <div className="gear-meta">
                    <span className="mono-kicker" style={{ fontSize: '0.7rem' }}>
                      {ver.powerRating} • {t.catalog.unitsCountLabel(ver.units.length)}
                    </span>
                    <div className="gear-modes">
                      {ver.availableForSale && (
                        <span className="mode-tag">{t.catalog.forSaleTag}</span>
                      )}
                      {ver.availableForRent && (
                        <span className="mode-tag">{t.catalog.forRentTag}</span>
                      )}
                    </div>
                  </div>

                  <h2 className="gear-title">{ver.name[lang]}</h2>
                  <p className="gear-tagline" style={{ marginBottom: 0 }}>
                    {ver.tagline[lang]}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
