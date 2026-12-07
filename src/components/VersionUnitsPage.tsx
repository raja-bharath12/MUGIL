import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { CategoryOverview, EquipmentItem, EquipmentUnit, Lang } from '../types';

interface VersionUnitsPageProps {
  category: CategoryOverview;
  version: EquipmentItem;
  lang: Lang;
  t: Translations;
  onBackToVersions: () => void;
  onSelectUnit: (unit: EquipmentUnit) => void;
}

export function VersionUnitsPage({
  category,
  version,
  lang,
  t,
  onBackToVersions,
  onSelectUnit,
}: VersionUnitsPageProps) {
  return (
    <section className="product-detail-page" aria-label={version.name[lang]}>
      <div className="container">
        <div className="detail-topbar">
          <button
            type="button"
            className="btn-outline"
            onClick={onBackToVersions}
            data-testid="back-to-versions"
          >
            <ArrowLeft size={17} />
            <span>{t.catalog.backToVersions(category.name[lang])}</span>
          </button>

          <span className="mono-kicker">
            {version.sku} • {t.catalog.unitsCountLabel(version.units.length)}
          </span>
        </div>

        <div className="section-head-row" style={{ marginBottom: 28 }}>
          <div>
            <span className="mono-kicker">
              {category.name[lang]} / {t.catalog.unitsPageCode}
            </span>
            <h1 className="section-heading" style={{ marginTop: 8 }}>
              {version.name[lang]}
            </h1>
            <p style={{ margin: '10px 0 0', color: 'var(--ivory-muted)', maxWidth: 640 }}>
              {version.description[lang]}
            </p>
          </div>
          <p className="section-desc">{t.catalog.unitsPageSubtitle}</p>
        </div>

        <div className="gear-grid">
          {version.units.map((unit) => (
            <article key={unit.id} className="gear-card clean-card">
              <button
                type="button"
                className="gear-card-trigger"
                onClick={() => onSelectUnit(unit)}
                aria-label={`${unit.label[lang]} — ${t.catalog.viewUnitDetailHint}`}
                data-testid={`unit-card-${unit.id}`}
              >
                <div className="gear-media">
                  <img src={unit.image || version.image} alt={unit.label[lang]} loading="lazy" />
                  <span className="unit-number-badge">
                    {t.catalog.unitNumberTag} #{unit.unitNumber}
                  </span>
                  <span className="gear-hover-pill">
                    <span>{t.catalog.viewUnitDetailHint.replace(' →', '')}</span>
                    <ArrowUpRight size={14} />
                  </span>
                </div>

                <div className="gear-body clean-body">
                  <div className="gear-meta">
                    <span className="mono-kicker" style={{ fontSize: '0.72rem' }}>
                      #{unit.unitNumber} • {unit.code}
                    </span>
                    <span className="mono-kicker" style={{ fontSize: '0.68rem', color: 'var(--silver-muted)' }}>
                      {version.powerRating}
                    </span>
                  </div>

                  <h2 className="gear-title">{unit.label[lang]}</h2>
                  <p className="gear-tagline" style={{ marginBottom: 0 }}>
                    {unit.note[lang]}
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
